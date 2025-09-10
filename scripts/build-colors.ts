import {
  RegistryColor,
  RegistryScaleSteps,
} from "@/registry/registry-colors-types";
import { neutralColors } from "@/scripts/radix-color-map";
import * as RadixColors from "@radix-ui/colors";
import Color from "colorjs.io";
import * as fs from "fs";
import * as path from "path";

const colors = Object.fromEntries(
  Object.entries(RadixColors).filter(([key]) => {
    // If it's a P3A and in neutralColors, include it
    if (key.includes("P3A")) {
      return neutralColors.some((nc) => key.toLowerCase().startsWith(nc));
    }
    // Otherwise, include all P3 (but not P3A unless above)
    return key.includes("P3");
  })
) as Record<string, Record<string, string>>;

const registryColors: {
  inherit: string;
  current: string;
  transparent: string;
  black: RegistryColor;
  white: RegistryColor;
  [key: string]: any;
} = {
  inherit: "inherit",
  current: "currentColor",
  transparent: "transparent",
  black: {
    hex: "#000",
    rgb: "0 0 0",
    hsl: "hsl(0 0% 0%)",
    oklch: "oklch(0 0 0)",
  },
  white: {
    hex: "#fff",
    rgb: "255 255 255",
    hsl: "hsl(0 0% 100%)",
    oklch: "oklch(1 0 0)",
  },
};

const stats = Object.fromEntries(
  Array.from({ length: 12 }, (_, i) => [
    i + 1,
    {
      light: { lightness: { max: 0, min: 1 }, chroma: { max: 0, min: 1 } },
      dark: { lightness: { max: 0, min: 1 }, chroma: { max: 0, min: 1 } },
    },
  ])
);

function convertToOklch(
  color: string,
  stepNum: string,
  scaleName?: string,
  isDark?: boolean
) {
  // console.log(`${color} ${stepNum} ${scaleName}`);

  const colorObj = new Color(color).to("oklch");
  const step = parseInt(stepNum);
  const [l, c, h] = colorObj.coords;

  if (stepNum !== "contrast") {
    const stepKey = step as keyof typeof stats;
    const statsKey = isDark ? "dark" : "light";

    stats[stepKey][statsKey].lightness.max = Math.max(
      stats[stepKey][statsKey].lightness.max,
      l
    );
    stats[stepKey][statsKey].lightness.min = Math.min(
      stats[stepKey][statsKey].lightness.min,
      l
    );

    stats[stepKey][statsKey].chroma.max = Math.max(
      stats[stepKey][statsKey].chroma.max,
      c
    );
    stats[stepKey][statsKey].chroma.min = Math.min(
      stats[stepKey][statsKey].chroma.min,
      c
    );
  }

  const a = colorObj.alpha;

  const lNorm = l === 1 ? "1" : l === 0 ? "0" : l.toFixed(3);
  const cNorm = c.toFixed(2) === "0.00" ? "0" : c.toFixed(2);
  const hNorm = Number.isNaN(h) ? "0" : h === 0 ? "0" : h.toFixed(1);
  let aNorm = "";
  if (a !== 1) {
    aNorm = ` / ${a.toFixed(2)}`;
  }

  // if (c === 0 || h === 0 || Number.isNaN(h)) {
  //   console.log(`\n\n${scaleName}-${stepNum}`);
  //   console.log(
  //     `${lNorm} (${l}) ${cNorm} (${c}) ${hNorm} (${h}) ${aNorm} (${a})`
  //   );
  //   // console.log(new Color(color).to("oklch"));
  //   console.log("h direct:   ", new Color(color).to("oklch").space.coords[2]);
  //   console.log(
  //     "in hex:     ",
  //     new Color(color).to("srgb").toString({ format: "hex" })
  //   );
  //   console.log("original:   ", color);
  //   console.log("normalized: ", h);
  //   console.log("result:     ", `oklch(${lNorm} ${cNorm} ${hNorm}${aNorm})`);
  //   // console.log(new Color(color).to("oklch"));
  // }

  // Handle NaN hue (occurs when chroma is 0)
  // let hNorm = "0";
  // if (!isNaN(h)) {
  //   hNorm = h.toFixed(2);
  //   if (hNorm.endsWith(".000")) {
  //     hNorm = hNorm.replace(/\.000$/, "");
  //   }
  // }

  return `oklch(${lNorm} ${cNorm} ${hNorm}${aNorm})`;
}

function convertToRgb(color: string) {
  const colorObj = new Color(color).to("srgb");
  const [r, g, b] = colorObj.coords;
  const a = colorObj.alpha;

  // Convert from 0-1 range to 0-255 range and round
  return (
    [
      Math.abs(Math.round(r * 255)),
      Math.abs(Math.round(g * 255)),
      Math.abs(Math.round(b * 255)),
    ].join(" ") + (a !== 1 ? a : "")
  );
}

function convertToHex(color: string) {
  return new Color(color).to("srgb").toString({ format: "hex" });
}

function convertToHsl(color: string) {
  return new Color(color).to("hsl").toString({
    format: "hsl",
    precision: 3,
  });
}

function generateContrastColor(step0: string, step9: string, step8: string) {
  const referenceBackgroundColor = new Color(step0);
  const distance = new Color(step9).deltaEOK(referenceBackgroundColor) * 100;

  // If the accent base color is close to the page background color, it's likely
  // white on white or black on black, so we want to return something that makes sense instead
  if (distance < 25) {
    return getTextColor(new Color(step8));
  }

  return getTextColor(new Color(step9));
}

function getTextColor(background: Color) {
  const white = new Color("oklch", [1, 0, 0]);

  if (Math.abs(white.contrastAPCA(background)) < 40) {
    const [L, C, H] = background.coords;
    return new Color("oklch", [0.25, Math.max(0.08 * C, 0.04), H]);
  }

  return white;
}

function generateRegistryColor(
  targetColor: string,
  stepNum: string,
  scaleName?: string,
  isDark?: boolean
): RegistryColor {
  const oklch = convertToOklch(targetColor, stepNum, scaleName, isDark);
  const rgb = convertToRgb(targetColor);
  const hsl = convertToHsl(targetColor).replace("none", "0");
  const hex = convertToHex(targetColor);

  const stepGeist =
    stepNum === "1" || stepNum === "2"
      ? null
      : stepNum === "contrast"
      ? "contrast"
      : (parseInt(stepNum) - 2).toString();

  return {
    stepRadix: stepNum,
    stepGeist: stepGeist,
    hex: hex,
    rgb: rgb,
    hsl: hsl,
    oklch: oklch,
  };
}

function buildRegistryColors(colors: Record<string, Record<string, string>>) {
  for (const scale in colors) {
    const scaleName = scale.replace("P3", "").replace("Dark", "");
    const isDark = scale.includes("Dark");
    const scaleNameNorm = scaleName.replace(/A/g, "-alpha").toLowerCase();

    // Initialize or get existing scale object
    if (!registryColors[scaleNameNorm]) {
      registryColors[scaleName] = {
        name: scaleNameNorm,
        light: {},
        dark: {},
      };
    }

    const scaleObj = registryColors[scaleName] as {
      name: string;
      light: RegistryScaleSteps;
      dark: RegistryScaleSteps;
    };

    let referenceBG = new Color("oklch", [1, 0, 0]);
    let referenceStep8 = new Color("oklch", [1, 0, 0]);
    let referenceStep9 = new Color("oklch", [1, 0, 0]);

    for (const color in colors[scale]) {
      const stepNum = color.match(/\d+/)?.[0].toString() || "0";

      if (stepNum === "8") {
        referenceStep8 = new Color(colors[scale][color]);
      }

      if (stepNum === "9") {
        referenceStep9 = new Color(colors[scale][color]);
      }

      if (stepNum === "0") {
        referenceBG = new Color(colors[scale][color]);
      }

      const targetColor = colors[scale][color];

      const registryColor = generateRegistryColor(
        targetColor,
        stepNum,
        scaleNameNorm,
        isDark
      );

      if (isDark) {
        scaleObj.dark[stepNum] = registryColor;
      } else {
        scaleObj.light[stepNum] = registryColor;
      }
    }

    const contrastColor = generateContrastColor(
      referenceBG.toString(),
      referenceStep9.toString(),
      referenceStep8.toString()
    );
    const contrastRegistryColor = generateRegistryColor(
      contrastColor.toString(),
      "contrast"
    );

    if (isDark) {
      scaleObj.dark["contrast"] = contrastRegistryColor;
    } else {
      scaleObj.light["contrast"] = contrastRegistryColor;
    }
  }

  console.log(JSON.stringify(stats, null, 2));
}

buildRegistryColors(colors);

// Write results to registry-colors.ts
function writeRegistryColors() {
  const outputPath = path.join(process.cwd(), "registry", "registry-colors.ts");
  const content = `export const registryColors = ${JSON.stringify(
    registryColors,
    null,
    2
  )} as const;
`;

  fs.writeFileSync(outputPath, content, "utf8");
  console.log("Registry colors written to registry/registry-colors.ts");
}

writeRegistryColors();
