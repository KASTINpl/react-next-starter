export const presets = [
  { name: "Ink & citron", ink: "#24362E", paper: "#E2EFAD" },
  { name: "Plum & clay", ink: "#512942", paper: "#F4C8AB" },
  { name: "Mist & slate", ink: "#657580", paper: "#E2E9ED" },
] as const;

export function parseHex(input: unknown): string | null {
  if (typeof input !== "string") return null;
  const match = /^#?([a-f0-9]{3}|[a-f0-9]{6})$/i.exec(input.trim());
  if (!match) return null;
  const digits = match[1];
  return (
    "#" +
    (digits.length === 3
      ? [...digits].map((digit) => digit + digit).join("")
      : digits
    ).toUpperCase()
  );
}

function luminance(hex: string) {
  function linearChannel(start: number) {
    const channel = Number.parseInt(hex.slice(start, start + 2), 16) / 255;
    return channel <= 0.04045
      ? channel / 12.92
      : ((channel + 0.055) / 1.055) ** 2.4;
  }
  return (
    0.2126 * linearChannel(1) +
    0.7152 * linearChannel(3) +
    0.0722 * linearChannel(5)
  );
}

export function contrastRatio(ink: string, paper: string) {
  const a = luminance(ink);
  const b = luminance(paper);
  return (Math.max(a, b) + 0.05) / (Math.min(a, b) + 0.05);
}

export const criteria = [
  { text: "Normal text", level: "AA", minimum: 4.5 },
  { text: "Large text", level: "AA", minimum: 3 },
  { text: "Normal text", level: "AAA", minimum: 7 },
  { text: "Large text", level: "AAA", minimum: 4.5 },
] as const;

export function pairUrl(ink: string, paper: string) {
  return `/desk?${new URLSearchParams({ ink, paper })}`;
}
