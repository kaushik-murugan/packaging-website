import fs from "node:fs";
import path from "node:path";
import styles from "./LoadingScreen.module.css";

interface LogoPathItem {
  d: string;
  fill: string;
}

interface ParsedLogoRegions {
  emblem: LogoPathItem[];
  uniq: LogoPathItem[];
  printers: LogoPathItem[];
}

const SVG_RELATIVE_PATH = path.join(
  "public",
  "images",
  "brand",
  "uniq-printers-logo.svg"
);

// Tightly frames the verified artwork bounds (220.2..853.0 x 262.3..1036.3)
const LOGO_VIEW_BOX = "220 260 636 780";

let cachedRegions: ParsedLogoRegions | null = null;

/**
 * Computes the vertical bounding range of an SVG path using M/L/C/H/V/Z commands.
 * Used only to group the verified logo SVG into non-overlapping visual bands
 * (emblem, UNIQ wordmark, PRINTERS sub-wordmark) without modifying the asset.
 */
function getPathYBounds(d: string): { minY: number; maxY: number } {
  const tokens = d.match(/[a-zA-Z]|-?\d*\.?\d+(?:e[-+]?\d+)?/g) ?? [];
  let cmd = "";
  let idx = 0;
  let x = 0;
  let y = 0;
  let startX = 0;
  let startY = 0;
  let minY = Infinity;
  let maxY = -Infinity;

  const recordY = (value: number) => {
    if (value < minY) minY = value;
    if (value > maxY) maxY = value;
  };

  const nextNum = () => {
    const val = parseFloat(tokens[idx] ?? "0");
    idx += 1;
    return val;
  };

  while (idx < tokens.length) {
    const token = tokens[idx];
    if (token && /^[a-zA-Z]$/.test(token)) {
      cmd = token;
      idx += 1;
    }

    if (cmd === "M" || cmd === "m") {
      const nx = nextNum();
      const ny = nextNum();
      x = cmd === "M" ? nx : x + nx;
      y = cmd === "M" ? ny : y + ny;
      startX = x;
      startY = y;
      recordY(y);
      cmd = cmd === "M" ? "L" : "l";
    } else if (cmd === "L" || cmd === "l") {
      const nx = nextNum();
      const ny = nextNum();
      x = cmd === "L" ? nx : x + nx;
      y = cmd === "L" ? ny : y + ny;
      recordY(y);
    } else if (cmd === "C" || cmd === "c") {
      nextNum();
      const y1 = nextNum();
      nextNum();
      const y2 = nextNum();
      const nx = nextNum();
      const ny = nextNum();
      if (cmd === "C") {
        recordY(y1);
        recordY(y2);
        x = nx;
        y = ny;
      } else {
        recordY(y + y1);
        recordY(y + y2);
        x += nx;
        y += ny;
      }
      recordY(y);
    } else if (cmd === "H" || cmd === "h") {
      const nx = nextNum();
      x = cmd === "H" ? nx : x + nx;
    } else if (cmd === "V" || cmd === "v") {
      const ny = nextNum();
      y = cmd === "V" ? ny : y + ny;
      recordY(y);
    } else if (cmd === "Z" || cmd === "z") {
      x = startX;
      y = startY;
      cmd = "";
    } else {
      idx += 1;
    }
  }

  return { minY, maxY };
}

function loadLogoRegions(): ParsedLogoRegions | null {
  if (cachedRegions) {
    return cachedRegions;
  }

  const svgPath = path.join(process.cwd(), SVG_RELATIVE_PATH);
  if (!fs.existsSync(svgPath)) {
    return null;
  }

  const rawSvg = fs.readFileSync(svgPath, "utf8");
  const matches = [...rawSvg.matchAll(/<path\b([^>]*)>/g)];

  const emblem: LogoPathItem[] = [];
  const uniq: LogoPathItem[] = [];
  const printers: LogoPathItem[] = [];

  matches.forEach((match, index) => {
    const attrs = match[1] ?? "";
    const d = attrs.match(/\bd="([^"]+)"/)?.[1];
    const fill = attrs.match(/\bfill="([^"]+)"/)?.[1];
    if (!d || !fill) return;

    // Skip only path 0, which is the full-canvas #FEFEFE background rectangle.
    // The original SVG file on disk remains completely untouched.
    if (index === 0 && fill.toUpperCase() === "#FEFEFE") {
      return;
    }

    const { minY, maxY } = getPathYBounds(d);
    if (maxY < 690) {
      emblem.push({ d, fill });
    } else if (minY >= 690 && maxY < 965) {
      uniq.push({ d, fill });
    } else {
      printers.push({ d, fill });
    }
  });

  if (emblem.length === 0 && uniq.length === 0 && printers.length === 0) {
    return null;
  }

  cachedRegions = { emblem, uniq, printers };
  return cachedRegions;
}

/**
 * Server Component rendering the official UNIQ Printers SVG grouped into three
 * coherent visual bands (emblem, UNIQ wordmark, PRINTERS sub-wordmark).
 * Preserves exact original colours, typography, and proportions while adding
 * a proper viewBox and removing the full-canvas white background in memory.
 */
export function OfficialLogoSvg() {
  const regions = loadLogoRegions();

  if (!regions) {
    // Graceful fallback if the SVG file is unavailable in an environment
    return (
      /* eslint-disable-next-line @next/next/no-img-element */
      <img
        src="/images/brand/uniq-printers-logo.png"
        alt="UNIQ Printers"
        width={1080}
        height={1350}
        className={styles.fallbackImage}
      />
    );
  }

  return (
    <svg
      className={styles.logoSvg}
      viewBox={LOGO_VIEW_BOX}
      xmlns="http://www.w3.org/2000/svg"
      role="img"
      aria-label="UNIQ Printers"
      focusable="false"
    >
      <g className={styles.regionEmblem}>
        {regions.emblem.map((item, idx) => (
          <path key={`e-${idx}`} d={item.d} fill={item.fill} />
        ))}
      </g>

      <g className={styles.regionUniq}>
        {regions.uniq.map((item, idx) => (
          <path key={`u-${idx}`} d={item.d} fill={item.fill} />
        ))}
      </g>

      <g className={styles.regionPrinters}>
        {regions.printers.map((item, idx) => (
          <path key={`p-${idx}`} d={item.d} fill={item.fill} />
        ))}
      </g>
    </svg>
  );
}
