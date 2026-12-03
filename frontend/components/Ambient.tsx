/** Fixed background scene. Purely decorative, so it is hidden from assistive technology. */
export default function Ambient() {
  return (
    <div className="ambient" aria-hidden="true">
      <div className="ambient__moon" />
      <div className="ambient__fog ambient__fog--a" />
      <div className="ambient__fog ambient__fog--b" />
      <svg className="ambient__horizon" viewBox="0 0 1600 240" preserveAspectRatio="xMidYMax slice" focusable="false">
        <path
          fill="#0e1322"
          d="M0 240V178C200 160 360 176 560 168S900 152 1100 166 1450 176 1600 162V240Z
             M180 176V128a24 24 0 0 1 48 0V176Z
             M420 172V112a28 28 0 0 1 56 0V172Z
             M696 168V92h8V168Z M682 112h36v8h-36Z
             M1020 164V122a22 22 0 0 1 44 0V164Z
             M1260 170V104a30 30 0 0 1 60 0V170Z
             M1416 170V104h8V170Z M1404 122h32v8h-32Z"
        />
        <path
          fill="#080b13"
          d="M0 240V206C240 196 420 212 640 206S1040 196 1240 208 1500 200 1600 204V240Z
             M30 240V150a38 38 0 0 1 76 0V240Z
             M1470 240V132a44 44 0 0 1 88 0V240Z"
        />
      </svg>
      <div className="ambient__grain" />
    </div>
  );
}
