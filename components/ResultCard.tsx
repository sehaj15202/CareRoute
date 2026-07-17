"use client";

import { CareOption, MetaPart } from "@/lib/care-data";

function Meta({ parts }: { parts: MetaPart[] }) {
  return (
    <>
      {parts.map((p, i) =>
        p.bold ? (
          <b key={i}>{p.text}</b>
        ) : p.warn ? (
          <span key={i} className="warn">
            {p.text}
          </span>
        ) : (
          <span key={i}>{p.text}</span>
        )
      )}
    </>
  );
}

export default function ResultCard({
  option,
  extraMeta,
  best,
  onToast,
}: {
  option: CareOption;
  extraMeta: MetaPart[];
  best: boolean;
  onToast: () => void;
}) {
  const ctaClass = `cta${option.ctaStyle ? ` ${option.ctaStyle}` : ""}`;

  return (
    <div className={`card${best ? " best" : ""}`}>
      <div className={`rail ${option.rail}`} />
      <div className="body">
        {best && <span className="fastest-tag">Fastest way to be seen</span>}
        <div className="time">
          {option.unit === "now" ? (
            <>
              Now<small>no wait</small>
            </>
          ) : (
            <>
              ~{option.time}
              <small>
                {option.unit}
                {option.unit === "hr" ? " wait" : ""}
              </small>
            </>
          )}
        </div>
        <div className="kind">{option.kind}</div>
        <div className="name">{option.name}</div>
        <div className="meta">
          <Meta parts={option.meta} />
          <Meta parts={extraMeta} />
        </div>
        {option.ctaHref ? (
          <a className={ctaClass} href={option.ctaHref}>
            {option.cta}
          </a>
        ) : (
          <button
            className={ctaClass}
            onClick={option.ctaAction === "hold-spot" ? onToast : undefined}
          >
            {option.cta}
          </button>
        )}
        <div className="src">{option.src}</div>
      </div>
    </div>
  );
}
