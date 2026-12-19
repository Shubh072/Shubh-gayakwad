import { useCallback, useState } from "react";
import { createPortal } from "react-dom";
import { CERTIFICATES, type Certificate } from "../data";
import { useOverlay } from "../hooks";
import { ArrowUpRight, CloseIcon } from "./Icons";

function CertModal({ cert, onClose }: { cert: Certificate; onClose: () => void }) {
  useOverlay(true, onClose);
  return createPortal(
    <div
      className="modal open"
      role="dialog"
      aria-modal="true"
      aria-labelledby="certTitle"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <div className="modal__panel">
        <button type="button" className="x-btn" aria-label="Close" onClick={onClose}>
          <CloseIcon />
        </button>
        <div className="mhead">
          <p>{cert.issuer}</p>
          <h2 id="certTitle">{cert.title}</h2>
        </div>
        <div className="cmodal">
          <p className="cmodal__meta">
            <span className={`cert__badge${cert.badge === "Distinction" ? " gold" : ""}`}>{cert.badge}</span>
            Issued {cert.date}
            {cert.meta?.map((m) => (
              <span key={m}> · {m}</span>
            ))}
          </p>
          <p className="cmodal__desc">{cert.summary}</p>
          <ul className="tags">
            {cert.skills.map((skill) => (
              <li key={skill}>{skill}</li>
            ))}
          </ul>
          <div className="cmodal__cta">
            <a className="pill pill--dark pill--arrow" href={cert.url} target="_blank" rel="noopener noreferrer">
              <span className="pill__in">
                View the certificate
                <span className="pill__badge">
                  <ArrowUpRight />
                </span>
              </span>
            </a>
            <button type="button" className="pill pill--outline" onClick={onClose}>
              <span className="pill__in">Close</span>
            </button>
          </div>
        </div>
      </div>
    </div>,
    document.body
  );
}

export default function Certifications() {
  const [open, setOpen] = useState<number | null>(null);
  const close = useCallback(() => setOpen(null), []);

  return (
    <section id="certifications" className="certs" aria-labelledby="certsTitle">
      <div className="shell">
        <header className="sec__head">
          <p className="eyebrow">Certifications</p>
          <h2 className="sec__h" id="certsTitle">
            Always learning.
          </h2>
          <p className="sec__p">Courses and credentials behind the work, each linked to its official certificate.</p>
        </header>
        <ol className="certs__list">
          {CERTIFICATES.map((cert, i) => (
            <li className="cert" key={cert.title}>
              <span className="cert__no">{String(i + 1).padStart(2, "0")}</span>
              <div className="cert__main">
                <p className="cert__by">{cert.issuer}</p>
                <h3 className="cert__t">{cert.title}</h3>
                <p className="cert__date">
                  {cert.date}
                  {cert.meta ? ` · ${cert.meta.join(" · ")}` : ""}
                </p>
              </div>
              <ul className="cert__tags tags">
                {cert.skills.map((skill) => (
                  <li key={skill}>{skill}</li>
                ))}
              </ul>
              <div className="cert__actions">
                <span className={`cert__badge${cert.badge === "Distinction" ? " gold" : ""}`}>{cert.badge}</span>
                <button type="button" className="cert__btn" onClick={() => setOpen(i)}>
                  Details
                </button>
                <a className="cert__btn cert__btn--dark" href={cert.url} target="_blank" rel="noopener noreferrer">
                  PDF <ArrowUpRight />
                </a>
              </div>
            </li>
          ))}
        </ol>
      </div>
      {open !== null && <CertModal cert={CERTIFICATES[open]} onClose={close} />}
    </section>
  );
}
