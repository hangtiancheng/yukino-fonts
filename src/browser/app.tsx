import { Highlight } from "@/code-snippet";
import installCommand from "@/examples/install.shellscript.txt?highlight";
import nextExample from "@/examples/next.tsx.txt?highlight";
import cssExample from "@/examples/plain.css.txt?highlight";
import {
  ricoStore,
  faceAtom,
  sizeAtom,
  textAtom,
  themeAtom,
  type RicoFace,
  type ThemePreference,
} from "@/store";

const FACES: { id: RicoFace; label: string }[] = [
  { id: "Rico_1", label: "Rico 1" },
  { id: "Rico_2", label: "Rico 2" },
];

const THEME_OPTIONS: { id: ThemePreference; label: string }[] = [
  { id: "system", label: "System" },
  { id: "light", label: "Light" },
  { id: "dark", label: "Dark" },
];

const faceClass = (face: RicoFace): string =>
  face === "Rico_1" ? "font-rico-1" : "font-rico-2";

const setFace = (face: RicoFace): void => void ricoStore.set(faceAtom, face);

function BrandAsset(props: { kind: "icon" | "wordmark" }): unknown {
  const icon = props.kind === "icon";
  return (
    <span className={`brand-asset brand-${props.kind}`} aria-hidden="true">
      {(["light", "dark"] as const).map((theme) => (
        <img
          src={`${import.meta.env.BASE_URL}rico-${props.kind}-${theme}.svg`}
          alt=""
          width={icon ? 44 : 82}
          height={icon ? 44 : 37}
          data-appearance={theme}
        />
      ))}
    </span>
  );
}

function Header(props: { theme: ThemePreference }): unknown {
  return (
    <header className="site-header">
      <div className="page-width header-layout">
        <a href="#top" className="brand-link" aria-label="Rico home">
          <BrandAsset kind="icon" />
        </a>
        <nav className="site-nav" aria-label="On this page">
          <a href="#type-tester">Type tester</a>
          <a href="#character-set">Character set</a>
          <a href="#install">Install</a>
        </nav>
        <div
          className="segmented theme-picker"
          role="group"
          aria-label="Color theme"
        >
          {THEME_OPTIONS.map(({ id, label }) => (
            <button
              type="button"
              aria-pressed={String(props.theme === id)}
              onClick={() => ricoStore.set(themeAtom, id)}
            >
              {label}
            </button>
          ))}
        </div>
      </div>
    </header>
  );
}

function Hero(props: { face: RicoFace }): unknown {
  return (
    <section className="page-width hero" aria-labelledby="rico-title">
      <div className="hero-specimen">
        <h1 id="rico-title" className={faceClass(props.face)}>
          Rico
        </h1>
      </div>
      <div className="hero-copy">
        <p>Handwriting in two cuts.</p>
        <p>
          A Latin-only display typeface for headlines, notes, and short
          passages.
        </p>
        <div className="hero-actions">
          <a className="primary-link" href="#type-tester">
            Try Rico
          </a>
          <a className="text-link" href="#install">
            Install the font
          </a>
        </div>
      </div>
    </section>
  );
}

function Tester(props: {
  face: RicoFace;
  size: number;
  text: string;
}): unknown {
  const onSize = (event: Event): void => {
    ricoStore.set(
      sizeAtom,
      Number((event.currentTarget as HTMLInputElement).value),
    );
  };
  const onText = (event: Event): void => {
    ricoStore.set(textAtom, (event.currentTarget as HTMLTextAreaElement).value);
  };

  return (
    <section
      className="page-width site-section"
      id="type-tester"
      aria-labelledby="tester-title"
    >
      <div className="section-header">
        <h2 id="tester-title">Type tester</h2>
        <div
          className="segmented face-picker"
          role="group"
          aria-label="Typeface cut"
        >
          {FACES.map(({ id, label }) => (
            <button
              type="button"
              aria-pressed={String(props.face === id)}
              onClick={() => setFace(id)}
            >
              {label}
            </button>
          ))}
        </div>
      </div>
      <div className="tester">
        <div className="tester-controls">
          <label className="sample-control">
            <span>Sample text</span>
            <textarea
              rows={1}
              value={props.text}
              onInput={onText}
              spellcheck={false}
              placeholder="Type your own sample"
            />
          </label>
          <label className="size-control">
            <span>Font size</span>
            <span className="size-value" aria-hidden="true">
              {props.size} px
            </span>
            <input
              type="range"
              min="12"
              max="160"
              step="1"
              value={String(props.size)}
              aria-valuetext={`${props.size} pixels`}
              onInput={onSize}
            />
          </label>
        </div>
        <div
          className={`tester-preview ${faceClass(props.face)}`}
          style={{ fontSize: `${props.size}px` }}
        >
          {props.text || "Rico"}
        </div>
      </div>
    </section>
  );
}

const CHAR_GROUPS: { label: string; chars: string }[] = [
  { label: "Uppercase", chars: "ABCDEFGHIJKLM\nNOPQRSTUVWXYZ" },
  { label: "Lowercase", chars: "abcdefghijklm\nnopqrstuvwxyz" },
  { label: "Digits", chars: "0123456789" },
];

function Charset(props: { face: RicoFace }): unknown {
  return (
    <section
      className="page-width site-section"
      id="character-set"
      aria-labelledby="charset-title"
    >
      <div className="section-header">
        <h2 id="charset-title">Character set</h2>
      </div>
      <div className="character-set">
        {CHAR_GROUPS.map(({ label, chars }) => (
          <div className="character-group">
            <h3>{label}</h3>
            <p className={faceClass(props.face)}>{chars}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

function Compare(props: { face: RicoFace }): unknown {
  return (
    <section className="page-width site-section" aria-labelledby="cuts-title">
      <div className="section-header">
        <h2 id="cuts-title">The two cuts</h2>
      </div>
      <div className="two-columns">
        {FACES.map(({ id, label }) => (
          <button
            type="button"
            className="cut-sample"
            aria-label={`Try ${label}`}
            aria-pressed={String(props.face === id)}
            onClick={() => setFace(id)}
          >
            <span className="cut-heading">
              <span>{label}</span>
              {props.face === id && (
                <span className="cut-active" aria-hidden="true">
                  Active
                </span>
              )}
            </span>
            <span className={`cut-name ${faceClass(id)}`}>Rico</span>
            <span className={`cut-text ${faceClass(id)}`}>
              The quick brown fox jumps over the lazy dog.
            </span>
          </button>
        ))}
      </div>
    </section>
  );
}

function Install(): unknown {
  return (
    <section
      className="page-width site-section"
      id="install"
      aria-labelledby="install-title"
    >
      <div className="section-header">
        <h2 id="install-title">Install</h2>
      </div>
      <div className="install-command">
        <Highlight snippet={installCommand} />
      </div>
      <div className="two-columns">
        <div className="code-sample">
          <h3>Next.js</h3>
          <Highlight snippet={nextExample} />
        </div>
        <div className="code-sample">
          <h3>Plain CSS</h3>
          <Highlight snippet={cssExample} />
        </div>
      </div>
    </section>
  );
}

function Footer(): unknown {
  return (
    <footer className="site-footer">
      <div className="page-width footer-layout">
        <a href="#top" className="brand-link" aria-label="Rico home">
          <BrandAsset kind="wordmark" />
        </a>
        <p>
          Part of{" "}
          <a
            href="https://www.npmjs.com/package/@yukino.js/fonts"
            target="_blank"
            rel="noreferrer"
          >
            @yukino.js/fonts
          </a>
        </p>
        <a
          className="footer-source"
          href="https://github.com/hangtiancheng/yukino-fonts"
          target="_blank"
          rel="noreferrer"
        >
          GitHub · MIT
        </a>
      </div>
    </footer>
  );
}

export default function App(props: { theme: ThemePreference }): unknown {
  const face = ricoStore.get(faceAtom);
  const size = ricoStore.get(sizeAtom);
  const text = ricoStore.get(textAtom);
  return (
    <div id="top" className="site">
      <Header theme={props.theme} />
      <main>
        <Hero face={face} />
        <Tester face={face} size={size} text={text} />
        <Charset face={face} />
        <Compare face={face} />
        <Install />
      </main>
      <Footer />
    </div>
  );
}
