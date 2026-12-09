import { chooseTemplate } from "../app/template-action";
import { type Template, templates } from "../lib/templates";
import { ComponentPreview } from "./component-preview";

export function TemplateGallery({ active }: { active: Template }) {
  const current = templates.find(({ id }) => id === active);
  return (
    <section id="templates" className="gallery" aria-labelledby="gallery-title">
      <div className="sectionHeading">
        <h2 id="gallery-title">Themes</h2>
        <p>
          Try a theme across the site. Your choice is saved in this browser.
        </p>
      </div>
      <div className="galleryGrid">
        <form
          className="templateChoices"
          action={chooseTemplate}
          aria-label="Site theme"
        >
          {templates.map(({ id, label, detail }) => (
            <button
              type="submit"
              name="template"
              value={id}
              key={id}
              aria-pressed={id === active}
              className="templateOption"
            >
              <span className={`templateIcon icon-${id}`} aria-hidden="true">
                Aa
              </span>
              <span>
                <strong>{label}</strong>
                <small>{detail}</small>
              </span>
              <i aria-hidden="true">{id === active ? "✓" : ""}</i>
            </button>
          ))}
        </form>
        <ComponentPreview templateName={current?.label ?? "Apple-inspired"} />
      </div>
    </section>
  );
}
