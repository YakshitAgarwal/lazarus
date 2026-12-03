"use client";

import { useEffect, useReducer } from "react";
import { scanStreamUrl } from "@/lib/api";
import { parseScanEvent } from "@/lib/events";
import { DEMO_ID, startMockStream } from "@/lib/mock";
import { createInitialScanState, reduceScan, type ScanState } from "@/lib/scanState";

/** Give up if the stream has not opened within this time. */
const CONNECT_TIMEOUT_MS = 10_000;

/**
 * Subscribes to a scan's progress and returns the current state.
 * The server replays every earlier event when a stream opens, so the state resets on each open.
 */
export function useScanStream(scanId: string): ScanState {
  const [state, dispatch] = useReducer(reduceScan, undefined, createInitialScanState);

  useEffect(() => {
    dispatch({ type: "reset" });

    if (scanId === DEMO_ID) return startMockStream(dispatch);

    let source: EventSource;
    try {
      source = new EventSource(scanStreamUrl(scanId));
    } catch {
      dispatch({ type: "error", message: "This scan address is not valid." });
      return undefined;
    }

    let opened = false;
    const giveUp = window.setTimeout(() => {
      if (opened) return;
      source.close();
      dispatch({ type: "lost" });
    }, CONNECT_TIMEOUT_MS);

    source.onopen = () => {
      opened = true;
      window.clearTimeout(giveUp);
      dispatch({ type: "reset" });
    };

    source.onmessage = (message: MessageEvent<string>) => {
      const event = parseScanEvent(message.data);
      if (!event) return;
      dispatch(event);
      // Close first, or the browser reconnects and replays the whole scan.
      if (event.type === "done" || event.type === "error") source.close();
    };

    source.onerror = () => {
      // While the browser is retrying, readyState is CONNECTING. CLOSED means it gave up.
      if (source.readyState === EventSource.CLOSED) {
        window.clearTimeout(giveUp);
        dispatch({ type: "lost" });
      }
    };

    return () => {
      window.clearTimeout(giveUp);
      source.close();
    };
  }, [scanId]);

  return state;
}
