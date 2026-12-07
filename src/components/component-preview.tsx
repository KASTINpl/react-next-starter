"use client";

import { useId, useRef, useState } from "react";

const typefaces = {
  Sans: '"DM Sans Variable", sans-serif',
  Serif: '"Instrument Serif", Georgia, serif',
  Mono: "ui-monospace, monospace",
};

export function ComponentPreview({ templateName }: { templateName: string }) {
  const [typeface, setTypeface] = useState<keyof typeof typefaces>("Sans");
  const [size, setSize] = useState(48);
  const dialog = useRef<HTMLDialogElement>(null);
  const infoId = useId();
  const sizeId = useId();
  const menuId = useId();
  return (
    <div className="previewPanel">
      <noscript>
        <style>
          {
            ".previewPanel .previewBar button, .previewPanel .previewControls, .previewPanel .specimenHero p { display: none }"
          }
        </style>
        <p>Enable JavaScript to try the type controls and preview menu.</p>
      </noscript>
      <div className="previewBar">
        <nav aria-label="Preview breadcrumb">
          <ol className="crumbs">
            <li>
              <a href="#templates">Templates</a>
            </li>
            <li aria-current="page">{templateName}</li>
          </ol>
        </nav>
        <button
          type="button"
          className="subtleButton"
          aria-haspopup="dialog"
          aria-controls={menuId}
          onClick={() => dialog.current?.showModal()}
        >
          Menu <span aria-hidden="true">☰</span>
        </button>
      </div>
      <div className="specimenHero">
        <h3
          style={{
            fontFamily: typefaces[typeface],
            fontSize: `${size / 16}rem`,
          }}
        >
          Form &amp; function.
        </h3>
        <p>Set the type for this hero. Try a new face or scale it up.</p>
      </div>
      <div className="previewControls">
        <label>
          Typeface
          <select
            value={typeface}
            onChange={(event) =>
              setTypeface(event.target.value as keyof typeof typefaces)
            }
          >
            {Object.keys(typefaces).map((name) => (
              <option key={name}>{name}</option>
            ))}
          </select>
        </label>
        <label htmlFor={sizeId}>
          <span>
            Type size <span aria-hidden="true">{size} px</span>
          </span>
          <input
            id={sizeId}
            type="range"
            aria-valuetext={`${size} pixels`}
            min="24"
            max="72"
            value={size}
            onChange={(event) => setSize(Number(event.target.value))}
          />
        </label>
        <div className="helpControl">
          <button
            type="button"
            className="subtleButton nativeHelp"
            popoverTarget={infoId}
          >
            Type guide
          </button>
          <div id={infoId} popover="auto" className="typePopover">
            <strong>Choosing a typeface</strong>
            <p>
              Try Serif for a headline, Sans for controls, or Mono when letters
              need to line up. The slider changes only the specimen.
            </p>
            <button
              className="subtleButton"
              type="button"
              popoverTarget={infoId}
              popoverTargetAction="hide"
            >
              Close
            </button>
          </div>
          <details className="fallbackHelp">
            <summary>Type guide</summary>
            <p>
              Try Serif for a headline, Sans for controls, or Mono when letters
              need to line up.
            </p>
          </details>
        </div>
      </div>
      <dialog
        className="drawer"
        id={menuId}
        ref={dialog}
        aria-label="Preview menu"
      >
        <div className="drawerHeader">
          <strong>Explore the starter</strong>
          <button
            className="subtleButton"
            type="button"
            onClick={() => dialog.current?.close()}
          >
            Close
          </button>
        </div>
        <nav aria-label="Preview menu links">
          {[
            ["Templates", "#templates"],
            ["Libraries", "#libraries"],
            ["Run it locally", "#setup"],
            ["Contrast desk", "/desk"],
          ].map(([label, href]) => (
            <a key={href} href={href} onClick={() => dialog.current?.close()}>
              {label}
              <span aria-hidden="true">↗</span>
            </a>
          ))}
        </nav>
      </dialog>
    </div>
  );
}
