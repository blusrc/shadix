"use client";

import { Card } from "@/registry/new-york/ui/card";
import { registryColors } from "@/registry/registry-colors";
import * as RadixColors from "@radix-ui/colors";
import Link from "next/link";

interface ColorInfo {
  stepRadix?: string;
  stepGeist?: string | null;
  hex: string;
  rgb: string;
  hsl: string;
  oklch: string;
}

interface ColorScale {
  name: string;
  light: Record<string, ColorInfo>;
  dark: Record<string, ColorInfo>;
  contrast?: Record<string, ColorInfo>;
}

interface BasicColor {
  hex: string;
  rgb: string;
  hsl: string;
  oklch: string;
}

interface RadixColorScale {
  [key: string]: string; // e.g., blue1: '#fbfdff', blue2: '#f4faff', etc.
}

function ColorSwatch({
  color,
  label,
  step,
}: {
  color: ColorInfo;
  label: string;
  step?: string;
}) {
  return (
    <div
      className="aspect-square w-full border"
      style={{ backgroundColor: color.oklch }}
    />
  );
}

function RadixColorSwatch({ hex }: { hex: string }) {
  return (
    <div
      className="aspect-square w-full border"
      style={{ backgroundColor: hex }}
    />
  );
}

function RadixColorScale({
  name,
  colorData,
  darkColorData,
}: {
  name: string;
  colorData: RadixColorScale;
  darkColorData?: RadixColorScale;
}) {
  const lightColors = Object.entries(colorData);
  const darkColors = darkColorData ? Object.entries(darkColorData) : [];

  return (
    <div className="flex flex-col">
      {/* Light Mode */}
      <div className="flex w-full items-center gap-1">
        <h4 className="text-sm font-medium mb-3 text-muted-foreground font-mono w-28 text-nowrap">
          {name}
        </h4>
        <div className="flex-1 grid grid-cols-12 gap-0">
          {lightColors.map(([step, hex]) => (
            <RadixColorSwatch key={`${name}-${step}`} hex={hex} />
          ))}
        </div>
      </div>

      {/* Dark Mode */}
      {/* {darkColors.length > 0 && (
        <div className="flex h-16 w-full items-center gap-1">
          <h4 className="text-sm font-medium mb-3 text-muted-foreground font-mono w-28 text-nowrap">
            {name}-dark
          </h4>
          <div className="flex-1 grid grid-cols-12 gap-0">
            {darkColors.map(([step, hex]) => (
              <RadixColorSwatch key={`${name}-dark-${step}`} hex={hex} />
            ))}
          </div>
        </div>
      )} */}
    </div>
  );
}

function ColorScale({
  name,
  colorData,
}: {
  name: string;
  colorData: ColorScale;
}) {
  const lightColors = Object.entries(colorData.light);
  const darkColors = Object.entries(colorData.dark);

  return (
    <div className=" flex flex-col">
      {/* Light Mode */}
      <div className="flex w-full items-center gap-1">
        <h4 className="text-sm font-medium mb-3 text-muted-foreground font-mono w-28 text-nowrap">
          {name}-light
        </h4>
        <div className="flex-1 grid grid-cols-12 gap-0">
          {lightColors.map(([step, color]) => {
            if (step !== "contrast") {
              return (
                <ColorSwatch
                  key={`${name}-light-${step}`}
                  color={color}
                  label={step}
                  step={color.stepRadix}
                />
              );
            }
          })}
        </div>
      </div>

      {/* Dark Mode */}
      {/* {darkColors.length > 0 && (
        <div className="flex h-16 w-full items-center gap-1">
          <h4 className="text-sm font-medium mb-3 text-muted-foreground font-mono w-28 text-nowrap">
            {name}-dark
          </h4>
          <div className="flex-1 grid grid-cols-13 gap-0">
            {darkColors.map(([step, color]) => (
              <ColorSwatch
                key={`${name}-dark-${step}`}
                color={color}
                label={step}
                step={color.stepRadix}
              />
            ))}
          </div>
        </div>
      )} */}
    </div>
  );
}

function BasicColorSwatch({
  name,
  color,
}: {
  name: string;
  color: BasicColor | string;
}) {
  if (typeof color === "string") {
    return (
      <div className="flex flex-col items-center gap-2">
        <div
          className="w-16 h-16 rounded-lg border shadow-sm flex items-center justify-center text-xs font-mono"
          style={{
            backgroundColor: color === "transparent" ? "transparent" : color,
            border: color === "transparent" ? "2px dashed #ccc" : undefined,
          }}
        >
          {color === "transparent" && "TRANSP"}
          {color === "inherit" && "INHERIT"}
          {color === "currentColor" && "CURRENT"}
        </div>
        <div className="text-center text-xs">
          <div className="font-medium capitalize">{name}</div>
          <div className="font-mono text-[10px] text-muted-foreground mt-1">
            {color}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="flex flex-col items-center gap-2">
      <div
        className="w-16 h-16 rounded-lg border shadow-sm"
        style={{ backgroundColor: color.hex }}
      />
      <div className="text-center text-xs">
        <div className="font-medium capitalize">{name}</div>
        <div className="font-mono text-[10px] text-muted-foreground mt-1">
          {color.hex}
        </div>
      </div>
    </div>
  );
}

export default function ColorsPage() {
  // Separate basic colors from color scales
  const basicColors: Record<string, BasicColor | string> = {};
  const colorScales: Record<string, ColorScale> = {};

  Object.entries(registryColors).forEach(([key, value]) => {
    if (
      typeof value === "string" ||
      (typeof value === "object" && "hex" in value)
    ) {
      basicColors[key] = value as BasicColor | string;
    } else if (typeof value === "object" && "light" in value) {
      colorScales[key] = value as ColorScale;
    }
  });

  // Process Radix UI colors
  const radixBaseColors = [
    "amber",
    "blue",
    "bronze",
    "brown",
    "crimson",
    "cyan",
    "gold",
    "grass",
    "gray",
    "green",
    "indigo",
    "iris",
    "jade",
    "lime",
    "mauve",
    "mint",
    "olive",
    "orange",
    "pink",
    "plum",
    "purple",
    "red",
    "ruby",
    "sage",
    "sand",
    "sky",
    "slate",
    "teal",
    "tomato",
    "violet",
    "yellow",
  ];

  const radixColors: Record<
    string,
    { light: RadixColorScale; dark?: RadixColorScale }
  > = {};

  radixBaseColors.forEach((colorName) => {
    const lightKey = colorName as keyof typeof RadixColors;
    const darkKey = `${colorName}Dark` as keyof typeof RadixColors;

    if (RadixColors[lightKey]) {
      radixColors[colorName] = {
        light: RadixColors[lightKey] as RadixColorScale,
        dark: RadixColors[darkKey]
          ? (RadixColors[darkKey] as RadixColorScale)
          : undefined,
      };
    }
  });

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      <header className="mb-8">
        <div className="flex items-center justify-between mb-4">
          <Link
            href="/"
            className="inline-flex items-center justify-center rounded-md text-sm font-medium ring-offset-background transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 border border-input bg-background hover:bg-accent hover:text-accent-foreground h-9 px-3"
          >
            ← Back
          </Link>
        </div>
        <h1 className="text-3xl font-bold tracking-tight mb-2">
          Color Palette
        </h1>
        <p className="text-muted-foreground">
          All colors from the registry with their light and dark variants
        </p>
      </header>

      {/* Basic Colors */}
      <section className="mb-12">
        <h2 className="text-2xl font-semibold mb-6">Basic Colors</h2>
        <Card className="p-6">
          <div className="grid grid-cols-2 sm:grid-cols-4 md:grid-cols-5 gap-6">
            {Object.entries(basicColors).map(([name, color]) => (
              <BasicColorSwatch key={name} name={name} color={color} />
            ))}
          </div>
        </Card>
      </section>

      {/* Radix UI Colors */}
      <section className="mb-12">
        <h2 className="text-2xl font-semibold mb-6">Radix UI Colors</h2>
        <div className="">
          {radixBaseColors.map((colorName) => {
            const registryColor = colorScales[colorName];
            const radixColor = radixColors[colorName];

            return (
              <div key={colorName} className="mb-8">
                {/* Registry version first (if exists) */}
                {registryColor && (
                  <ColorScale
                    key={`registry-${colorName}`}
                    name={`${colorName} (registry)`}
                    colorData={registryColor}
                  />
                )}

                {/* Radix version second (if exists) */}
                {radixColor && (
                  <RadixColorScale
                    key={`radix-${colorName}`}
                    name={`${colorName} (radix)`}
                    colorData={radixColor.light}
                    darkColorData={radixColor.dark}
                  />
                )}
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
}
