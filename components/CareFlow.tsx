"use client";

import { useEffect, useRef, useState } from "react";
import {
  Category,
  Who,
  careOptions,
  categories,
  categorySubtitles,
  contextNote,
  routes,
  whoChoices,
} from "@/lib/care-data";
import ResultCard from "@/components/ResultCard";

type Screen = "who" | "what" | "results";

export default function CareFlow() {
  const [screen, setScreen] = useState<Screen>("who");
  const [who, setWho] = useState<Who>("adult");
  const [category, setCategory] = useState<Category | null>(null);
  const [toastVisible, setToastVisible] = useState(false);
  const stageRef = useRef<HTMLDivElement>(null);
  const toastTimer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);

  useEffect(() => {
    stageRef.current?.scrollTo({ top: 0 });
  }, [screen]);

  useEffect(() => () => clearTimeout(toastTimer.current), []);

  function showToast() {
    setToastVisible(true);
    clearTimeout(toastTimer.current);
    toastTimer.current = setTimeout(() => setToastVisible(false), 2600);
  }

  return (
    <div className="phone">
      <div className="er-bar" role="alert">
        <span className="dot" aria-hidden="true" />
        <p>
          <b>Chest pain, trouble breathing, stroke signs, severe bleeding?</b>{" "}
          Don&apos;t wait — call now.
        </p>
        <a href="tel:911">Call 911</a>
      </div>

      <div className="stage" ref={stageRef}>
        {screen === "who" && (
          <section className="screen">
            <div className="brand">
              <h1>CareRoute</h1>
              <span>Peel &amp; West GTA pilot</span>
            </div>
            <h2 className="q">Who needs care right now?</h2>
            <p className="sub">
              We&apos;ll find the fastest safe place to be seen tonight — ER,
              urgent care, pharmacist, or a virtual doctor.
            </p>
            <div className="choices">
              {whoChoices.map((w) => (
                <button
                  key={w.id}
                  className="choice"
                  onClick={() => {
                    setWho(w.id);
                    setScreen("what");
                  }}
                >
                  <span className="emoji">{w.emoji}</span>
                  <span>
                    <span className="t">{w.title}</span>
                    <span className="d">{w.desc}</span>
                  </span>
                </button>
              ))}
            </div>
            <div className="steps">
              <i className="on" />
              <i />
              <i />
            </div>
          </section>
        )}

        {screen === "what" && (
          <section className="screen">
            <button className="back" onClick={() => setScreen("who")}>
              ← Back
            </button>
            <h2 className="q">What&apos;s going on?</h2>
            <p className="sub">
              Pick the closest match — this isn&apos;t a diagnosis, it just
              helps us rank the right kinds of care. Not sure? That&apos;s an
              option too.
            </p>
            <div className="grid2">
              {categories.map((c) => (
                <button
                  key={c.id}
                  className="choice"
                  onClick={() => {
                    setCategory(c.id);
                    setScreen("results");
                  }}
                >
                  <span className="emoji">{c.emoji}</span>
                  <span>
                    <span className="t">{c.label}</span>
                  </span>
                </button>
              ))}
            </div>
            <div className="steps">
              <i className="on" />
              <i className="on" />
              <i />
            </div>
          </section>
        )}

        {screen === "results" && category && (
          <section className="screen">
            <button className="back" onClick={() => setScreen("what")}>
              ← Change symptoms
            </button>
            <div className="results-head">
              <div className="loc">
                📍 Near Brampton — L6Y ·{" "}
                <u style={{ cursor: "pointer" }}>change</u>
              </div>
              <h2 className="q">Fastest ways to be seen</h2>
              <p className="sub">{categorySubtitles[category]}</p>
            </div>
            <div className="cards">
              {routes[category].map((optionId, i) => (
                <ResultCard
                  key={optionId}
                  option={careOptions[optionId]}
                  extraMeta={contextNote(who, optionId)}
                  best={i === 0}
                  onToast={showToast}
                />
              ))}
            </div>
            <p className="src">
              Wait times as posted by each hospital · refreshed 15 min ago ·
              clinic hours phone-verified this week. Times are estimates to
              first assessment — triage severity always comes first.
            </p>
          </section>
        )}
      </div>

      <div className={`toast${toastVisible ? " show" : ""}`}>
        Request sent — the clinic will text you back
      </div>

      <div className="foot">
        CareRoute is an independent information service, not medical advice,
        and isn&apos;t affiliated with any hospital. For free 24/7 nurse advice
        call <a href="tel:811">811</a>. In an emergency call 911.
      </div>
    </div>
  );
}
