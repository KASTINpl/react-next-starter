export const templates = [
  {
    id: "apple",
    label: "Apple-inspired",
    detail: "Clean lines and a single blue accent",
  },
  {
    id: "editorial",
    label: "Editorial",
    detail: "Warm paper and expressive serif type",
  },
  { id: "studio", label: "Studio", detail: "A dark canvas and amber controls" },
] as const;

export type Template = (typeof templates)[number]["id"];
export function isTemplate(value: unknown): value is Template {
  return templates.some(({ id }) => value === id);
}
