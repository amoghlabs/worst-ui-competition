import { useEffect, useRef, useState } from "react";
import { FIRST_DAY, LAST_DAY, formatDate, initialBounds, midpoint, narrow } from "./search";

type Stage =
  | "start"
  | "today"
  | "search"
  | "sure"
  | "really"
  | "roman"
  | "errors"
  | "submit"
  | "done";
const originalTiles = ["31", "1", "2", "?", "32", "TODAY", "MON", "SUN"];

function Arrow({ direction = "right" }: { direction?: "right" | "left" }) {
  return (
    <svg
      width="26"
      height="26"
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
      style={{ transform: direction === "left" ? "rotate(180deg)" : undefined }}
    >
      <path
        d="M4 12h16m-7-7 7 7-7 7"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="square"
      />
    </svg>
  );
}

export default function App() {
  const [stage, setStage] = useState<Stage>("start");
  const [bounds, setBounds] = useState(initialBounds);
  const [steps, setSteps] = useState(0);
  const [tiles, setTiles] = useState(originalTiles);
  const [notice, setNotice] = useState("");
  const [help, setHelp] = useState(false);
  const [roman, setRoman] = useState("");
  const [errorPhase, setErrorPhase] = useState(0);
  const [seconds, setSeconds] = useState(3);
  const [submitSpot, setSubmitSpot] = useState(0);
  const lastShuffle = useRef(0);
  const guess = midpoint(bounds);
  const found = bounds.low === bounds.high;
  const started = stage !== "start";
  const done = stage === "done";

  useEffect(() => {
    if (stage !== "errors") return;
    const timer = window.setInterval(() => {
      setErrorPhase(1);
      setSeconds((value) => Math.max(0, value - 1));
    }, 1000);
    const finish = window.setTimeout(() => setStage("submit"), 4000);
    return () => {
      clearInterval(timer);
      clearTimeout(finish);
    };
  }, [stage]);

  useEffect(() => {
    if (stage !== "submit") return;
    const timer = window.setInterval(() => setSubmitSpot((value) => (value + 1) % 4), 3400);
    return () => clearInterval(timer);
  }, [stage]);

  function shuffle() {
    if (Date.now() - lastShuffle.current < 650) return;
    lastShuffle.current = Date.now();
    setTiles((current) => [...current.slice(3), ...current.slice(0, 3)]);
  }

  function answer(choice: "before" | "after" | "equal") {
    if (choice === "equal" && found) {
      setNotice("");
      setStage("sure");
      return;
    }
    if (found) {
      setNotice("There is literally one date left. Try the tiny button.");
      return;
    }
    setBounds((current) => narrow(current, choice));
    setSteps((current) => current + 1);
    setNotice(choice === "equal" ? "Nope. Keep searching." : "");
  }

  function reset() {
    setStage("start");
    setBounds(initialBounds);
    setSteps(0);
    setNotice("");
    setRoman("");
    setErrorPhase(0);
    setSeconds(3);
    setSubmitSpot(0);
  }

  const stageNumber =
    stage === "start" || stage === "today" ? "01" : stage === "search" ? "02" : done ? "04" : "03";

  return (
    <div className="app-shell">
      <div className="announcement">
        <span>100% FUNCTIONAL.</span>
        <span>0% CONSIDERATE.</span>
        <span className="announcement-extra">YOUR TIME IS NOT OUR PRIORITY.</span>
        <span className="announcement-star">✳</span>
      </div>
      <header className="site-header">
        <a className="wordmark" href="./" aria-label="Bad Date home">
          <span className="logo-calendar">
            <i />
            <b>?</b>
          </span>
          bad<span className="wordmark-serif">date</span>
          <sup>®</sup>
        </a>
        <div className="header-right">
          <span className="version">a user-hostile experience™</span>
          <button className="help-button" onClick={() => setHelp(true)}>
            Help <span>↗</span>
          </button>
        </div>
      </header>

      <main>
        <section className="hero">
          <div className="eyebrow">
            <span className="little-square" /> THE WORLD'S LEAST HELPFUL DATE PICKER
          </div>
          <h1>
            It's a date.
            <br />
            <span>Not a simple one.</span>
            <svg
              className="heading-scribble"
              viewBox="0 0 580 22"
              preserveAspectRatio="none"
              aria-hidden="true"
            >
              <path
                d="M5 12Q250-2 570 9M40 19Q290 9 535 17"
                fill="none"
                stroke="currentColor"
                strokeWidth="4"
              />
            </svg>
          </h1>
          <p>Why use a calendar when you could use a problem?</p>
          <div className="hero-sticker">
            <span>POWERED BY</span>
            <strong>
              BINARY
              <br />
              SUFFERING
            </strong>
            <span>O(log your patience)</span>
          </div>
          <div className="hand-note">
            a simple task, made worse.
            <svg viewBox="0 0 90 55" aria-hidden="true">
              <path
                d="M5 5Q80 0 65 45m-10-12 10 13 13-10"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
              />
            </svg>
          </div>
        </section>

        <div className="workspace">
          <section
            className={`picker-panel ${done ? "completed-panel" : ""}`}
            aria-label="Date picker"
          >
            <div className="panel-bar">
              <span>
                <span className="status-dot" /> DATE SELECTION DEPARTMENT
              </span>
              <span>
                CASE NO. 000{steps + 1} <span className="bar-cross">×</span>
              </span>
            </div>
            <div className="picker-body">
              <div className="section-meta">
                <span>STEP {stageNumber} / UNNECESSARY</span>
                <span className="mandatory-label">MANDATORY FUN</span>
              </div>

              {stage === "start" && (
                <div className="start-content">
                  <span className="small-sticker">IT'S JUST ONE DATE.</span>
                  <h2>
                    Let's make this
                    <br />
                    <em>unnecessarily difficult.</em>
                  </h2>
                  <p>
                    You have a date in mind.
                    <br />
                    We have a deeply inefficient way to find it.
                  </p>
                  <button className="pick-button" onClick={() => setStage("today")}>
                    PICK A DATE <Arrow />
                  </button>
                  <div className="button-disclaimer">
                    By clicking, you agree to regret clicking.
                  </div>
                  <div className="decorative-slider" aria-hidden="true">
                    <div />
                    <span>2000</span>
                    <span>somewhere in here, probably</span>
                    <span>2050</span>
                  </div>
                </div>
              )}

              {stage === "today" && (
                <div className="today-content">
                  <h2>
                    WHICH DAY
                    <br />
                    <em>IS TODAY?</em>
                  </h2>
                  <p>A quick security question. For absolutely no reason.</p>
                  <div
                    className="tile-grid"
                    onMouseLeave={() => {
                      lastShuffle.current = 0;
                    }}
                  >
                    {tiles.map((tile) => (
                      <button
                        key={tile}
                        className={`day-tile tile-${originalTiles.indexOf(tile)}`}
                        onPointerEnter={(event) => {
                          if (event.pointerType === "mouse") shuffle();
                        }}
                        onClick={() => {
                          if (tile === "TODAY") {
                            setStage("search");
                            setNotice("");
                          } else setNotice(`${tile}? An interesting interpretation of “today”.`);
                        }}
                      >
                        {tile}
                      </button>
                    ))}
                  </div>
                  <p className="tiny-copy">
                    They move. You can still click them. Or use Tab, you overachiever.
                  </p>
                </div>
              )}

              {stage === "search" && (
                <div className="search-content">
                  <h2>
                    {found ? (
                      <>
                        Found a date!
                        <br />
                        <em>Is it even yours?</em>
                      </>
                    ) : (
                      <>
                        Your date is in here.
                        <br />
                        <em>Allegedly.</em>
                      </>
                    )}
                  </h2>
                  <p>
                    {found
                      ? "Found a date! Are you sure it's yours?"
                      : "Think of a date. Let the machine do the overthinking."}
                  </p>
                  <div className="guess-area">
                    <span className="slider-instruction">DO NOT TOUCH. IT HAS TRUST ISSUES.</span>
                    <div
                      className="slider-track"
                      role="meter"
                      aria-label="App-controlled date guess"
                      aria-valuemin={FIRST_DAY}
                      aria-valuemax={LAST_DAY}
                      aria-valuenow={guess}
                      aria-valuetext={formatDate(guess)}
                    >
                      <div
                        className="slider-fill"
                        style={{
                          width: `${((guess - FIRST_DAY) / (LAST_DAY - FIRST_DAY)) * 100}%`,
                        }}
                      />
                      <div
                        className="slider-thumb"
                        style={{ left: `${((guess - FIRST_DAY) / (LAST_DAY - FIRST_DAY)) * 100}%` }}
                      >
                        <span key={steps}>↕</span>
                      </div>
                    </div>
                    <div className="slider-labels">
                      <span>1 JAN 2000</span>
                      <span>31 DEC 2050</span>
                    </div>
                    <div className="guess-date" aria-live="polite">
                      Is it {formatDate(guess)}?
                    </div>
                  </div>
                  <div className={`search-actions ${steps % 2 ? "swapped" : ""}`}>
                    <button className="before-button" onClick={() => answer("before")}>
                      <Arrow direction="left" /> BEFORE
                    </button>
                    <button className="after-button" onClick={() => answer("after")}>
                      AFTER <Arrow />
                    </button>
                  </div>
                  <button
                    className={`thats-it ${found ? "ready" : ""}`}
                    onClick={() => answer("equal")}
                  >
                    THAT'S IT
                  </button>
                  <div className="search-hint">
                    before = earlier · after = later
                    <br />
                    Already correct? Keep pressing THAT'S IT. We need the reassurance.
                  </div>
                </div>
              )}

              {(stage === "sure" || stage === "really") && (
                <div className="confirmation-content">
                  <div className="big-symbol">?!</div>
                  <h2>
                    Are you
                    <br />
                    <em>{stage === "really" ? "REALLY sure?" : "sure?"}</em>
                  </h2>
                  <p>{formatDate(guess)}. That's quite a commitment.</p>
                  <button
                    className="pick-button"
                    onClick={() => setStage(stage === "sure" ? "really" : "roman")}
                  >
                    {stage === "sure" ? "YES, UNFORTUNATELY" : "YES. REALLY."}
                    <Arrow />
                  </button>
                  <button className="text-button" onClick={reset}>
                    No. Let's ruin my day again.
                  </button>
                </div>
              )}

              {stage === "roman" && (
                <form
                  className="roman-content"
                  onSubmit={(event) => {
                    event.preventDefault();
                    setStage("errors");
                  }}
                >
                  <h2>
                    One last thing.
                    <br />
                    <em>When in Rome…</em>
                  </h2>
                  <label htmlFor="roman">Type the date in Roman numerals to continue.</label>
                  <input
                    id="roman"
                    value={roman}
                    onChange={(event) => setRoman(event.target.value)}
                    placeholder="XVIII / XI / MMXXVI… or whatever"
                    autoComplete="off"
                  />
                  <p className="tiny-copy">
                    Our Roman numeral verification department is on lunch. Anything goes.
                  </p>
                  <button className="pick-button" type="submit">
                    THIS LOOKS ROMAN <Arrow />
                  </button>
                </form>
              )}

              {stage === "errors" && (
                <div className="error-content" role="status">
                  <div className="error-symbol">!</div>
                  <span className="eyebrow">AN ENTIRELY AVOIDABLE ERROR</span>
                  <h2>
                    {errorPhase === 0 ? (
                      <>
                        Date too
                        <br />
                        <em>Tuesday.</em>
                      </>
                    ) : (
                      <>
                        Monday?
                        <br />
                        <em>Not on our watch.</em>
                      </>
                    )}
                  </h2>
                  <p>
                    {errorPhase === 0
                      ? "Recalibrating the concept of a weekday…"
                      : "That Monday is unavailable, try again in 3 seconds."}
                  </p>
                  <div className="error-count">Please endure: {seconds}s</div>
                  <p className="tiny-copy">
                    Fake error. Real inconvenience. Your chosen date is safe.
                  </p>
                </div>
              )}

              {stage === "submit" && (
                <div className="submit-content">
                  <div className="big-symbol">✓?</div>
                  <h2>
                    All done.
                    <br />
                    <em>Except you aren't.</em>
                  </h2>
                  <p>
                    Just hit Submit.
                    <br />
                    It's around here somewhere.
                  </p>
                  <div className="submit-playground">
                    <span>NOTHING TO SEE HERE</span>
                    <button
                      className={`elusive-submit spot-${submitSpot}`}
                      onClick={() => setStage("done")}
                    >
                      Submit
                    </button>
                  </div>
                </div>
              )}

              {done && (
                <div className="done-content">
                  <span className="success-label">AGAINST ALL ODDS, A DATE.</span>
                  <p className="you-picked">You picked:</p>
                  <h2 className="result-date">{formatDate(guess, true)}</h2>
                  <p className="was-hard">Was that so hard?</p>
                  <div className="final-steps">
                    {steps} search steps. One perfectly ordinary date.
                  </div>
                  <button className="pick-button" onClick={reset}>
                    SUFFER AGAIN <Arrow />
                  </button>
                </div>
              )}
              {notice && (
                <div className="inline-notice" role="status">
                  {notice}
                </div>
              )}
            </div>
            <div className="panel-footer">
              <span>
                <span className="status-dot" />{" "}
                {done ? "INCONVENIENCE COMPLETE" : "ALL SYSTEMS UNHELPFUL"}
              </span>
              <span>NO REFUNDS ON YOUR TIME ↗</span>
            </div>
          </section>

          <aside className="sidebar">
            <section className="progress-card">
              <div className="card-topline">
                YOUR PROGRESS <span>↗</span>
              </div>
              <div className="progress-number">
                Step <strong>{steps}</strong> of <span>??</span>
              </div>
              <div className="useless-progress">
                <div style={{ width: `${started ? 18 + ((steps * 17) % 66) : 12}%` }} />
              </div>
              <div className="progress-caption">Looking productive. Doing our best.</div>
              <div className="estimate">
                <span>Estimated time remaining:</span>
                <strong>yes.</strong>
              </div>
            </section>
            <section className="note-card">
              <span className="tape" />
              <span className="note-title">A NOTE FROM THE DEVS</span>
              <p>
                “We could've used
                <br />a calendar.
                <br />
                <em>We chose violence.</em>”
              </p>
              <span className="note-signature">— the bad date team</span>
              <svg className="note-star" viewBox="0 0 50 50" aria-hidden="true">
                <path
                  d="m25 1 4 16L43 7l-9 15 15 5-17 3 8 16-14-10-8 13 1-18L2 29l15-7L9 8l13 10Z"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                />
              </svg>
            </section>
            <div className="trust-stamp">
              <span className="stamp-mark">×</span>
              <div>
                NOT RECOMMENDED BY
                <br />
                <strong>literally anyone.</strong>
              </div>
            </div>
          </aside>
        </div>

        <section className="benefits" aria-label="Terrible features">
          <div>
            <span className="benefit-icon">↔</span>
            <div>
              <h3>Binary search. Maximum despair.</h3>
              <p>18,628 dates. Only one is yours. Good luck.</p>
            </div>
          </div>
          <div>
            <span className="benefit-icon font-serif">Aa</span>
            <div>
              <h3>Designed against you.</h3>
              <p>Every bad decision? Completely intentional.</p>
            </div>
          </div>
          <div>
            <span className="benefit-icon">✓</span>
            <div>
              <h3>Eventually, a real date.</h3>
              <p>The journey is terrible. The result is correct.</p>
            </div>
          </div>
        </section>
      </main>
      <footer className="site-footer">
        <span>© {new Date().getFullYear()} BAD DATE. ALL PATIENCE RESERVED.</span>
        <span>
          Made with questionable intentions. <span className="footer-star">✳</span>
        </span>
      </footer>
      {help && (
        <div className="modal-backdrop" onClick={() => setHelp(false)}>
          <section
            className="help-modal"
            role="dialog"
            aria-modal="true"
            aria-label="Help"
            onClick={(event) => event.stopPropagation()}
          >
            <span>HELP DESK</span>
            <h2>No.</h2>
            <button autoFocus onClick={() => setHelp(false)}>
              Understood. <span>×</span>
            </button>
          </section>
        </div>
      )}
    </div>
  );
}
