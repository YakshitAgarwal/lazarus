import HeroStone from "@/components/HeroStone";
import RepoForm from "@/components/RepoForm";

export default function HomePage() {
  return (
    <>
      <section className="shell hero">
        <div>
          <h1 className="hero__title">Raise your dead links.</h1>
          <p className="hero__lede">
            Paste a GitHub repository. Lazarus reads its markdown files, finds the links that no longer work, and brings
            each one back with a saved copy or a replacement it has confirmed loads.
          </p>
          <RepoForm />
        </div>
        <HeroStone />
      </section>

      <section className="shell steps" aria-labelledby="how-title">
        <h2 id="how-title" className="steps__title">
          How a scan works
        </h2>
        <ol className="steps__list">
          <li className="steps__item">
            <span className="steps__n" aria-hidden="true">
              1
            </span>
            <h3>Find every link</h3>
            <p>Lazarus reads each markdown file in the repository and lists every link with its file and line number.</p>
          </li>
          <li className="steps__item">
            <span className="steps__n" aria-hidden="true">
              2
            </span>
            <h3>Check each one</h3>
            <p>
              Web addresses are requested live. File paths and #heading links are checked against the repository itself.
            </p>
          </li>
          <li className="steps__item">
            <span className="steps__n" aria-hidden="true">
              3
            </span>
            <h3>Bring the dead back</h3>
            <p>
              For each dead address Lazarus looks for a saved copy in the Wayback Machine. If there is none, an AI model
              suggests a replacement, and Lazarus shows it only after confirming the page loads.
            </p>
          </li>
        </ol>
      </section>
    </>
  );
}
