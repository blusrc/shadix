import * as fs from "fs";

import { registryColors } from "@/registry/registry-colors";
import { RegistryScale } from "@/registry/registry-colors-types";
import { neutralColors, semanticColors } from "@/scripts/radix-color-map";

const template = {
  $schema: "https://ui.shadcn.com/schema/registry-item.json",
  name: "custom-theme",
  type: "registry:theme",
};

const registryPath = "public/r/";

function writeBaseColorEndpoint(color: RegistryScale) {
  const targetColor = color;

  const content: any = {
    $schema: "https://ui.shadcn.com/schema/registry-item.json",
    name: color.name,
    type: "registry:theme",
    cssVars: {
      light: {
        background: registryColors.white.oklch,
        foreground: targetColor.light["12"].oklch,

        card: registryColors.white.oklch,
        "card-foreground": targetColor.light["12"].oklch,

        popover: registryColors.white.oklch,
        "popover-foreground": targetColor.light["12"].oklch,

        primary: targetColor.light["12"].oklch,
        "primary-foreground": targetColor.light["contrast"].oklch,

        secondary: targetColor.light["2"].oklch,
        "secondary-foreground": targetColor.light["12"].oklch,

        muted: targetColor.light["2"].oklch,
        "muted-foreground": targetColor.light["11"].oklch,

        accent: targetColor.light["4"].oklch,
        "accent-foreground": targetColor.light["12"].oklch,

        destructive: targetColor.light["12"].oklch,

        border: targetColor.light["6"].oklch,
        input: targetColor.light["7"].oklch,
        ring: targetColor.light["8"].oklch,

        sidebar: targetColor.light["2"].oklch,
        "sidebar-foreground": targetColor.light["12"].oklch,
        "sidebar-primary": targetColor.light["12"].oklch,
        "sidebar-primary-foreground": targetColor.light["contrast"].oklch,
        "sidebar-accent": targetColor.light["4"].oklch,
        "sidebar-accent-foreground": targetColor.light["12"].oklch,
        "sidebar-border": targetColor.light["6"].oklch,
        "sidebar-ring": targetColor.light["8"].oklch,
      },
      dark: {
        background: targetColor.dark["1"].oklch,
        foreground: targetColor.dark["12"].oklch,

        card: targetColor.dark["2"].oklch,
        "card-foreground": targetColor.dark["12"].oklch,

        popover: targetColor.dark["1"].oklch,
        "popover-foreground": targetColor.dark["12"].oklch,

        primary: targetColor.dark["12"].oklch,
        "primary-foreground": targetColor.dark["contrast"].oklch,

        secondary: targetColor.dark["2"].oklch,
        "secondary-foreground": targetColor.dark["12"].oklch,

        muted: targetColor.dark["2"].oklch,
        "muted-foreground": targetColor.dark["11"].oklch,

        accent: targetColor.dark["4"].oklch,
        "accent-foreground": targetColor.dark["12"].oklch,

        border: targetColor.dark["6"].oklch,
        input: targetColor.dark["7"].oklch,
        ring: targetColor.dark["8"].oklch,

        sidebar: targetColor.dark["2"].oklch,
        "sidebar-foreground": targetColor.dark["12"].oklch,
        "sidebar-primary": targetColor.dark["12"].oklch,
        "sidebar-primary-foreground": targetColor.dark["contrast"].oklch,
        "sidebar-accent": targetColor.dark["4"].oklch,
        "sidebar-accent-foreground": targetColor.dark["12"].oklch,
        "sidebar-border": targetColor.dark["6"].oklch,
        "sidebar-ring": targetColor.dark["8"].oklch,
      },
    },
  };

  fs.writeFileSync(
    `${registryPath}base-${targetColor.name}.json`,
    JSON.stringify(content, null, 2)
  );
}

function writeErrorColorEndpoint(color: RegistryScale) {
  const targetColor = color;
  const content: any = {
    $schema: "https://ui.shadcn.com/schema/registry-item.json",
    name: color.name,
    type: "registry:theme",
    cssVars: {
      light: {
        destructive: targetColor.light["10"].oklch,
        "destructive-foreground": targetColor.light["contrast"].oklch,
      },
      dark: {
        destructive: targetColor.dark["10"].oklch,
        "destructive-foreground": targetColor.dark["contrast"].oklch,
      },
    },
  };

  fs.writeFileSync(
    `${registryPath}error-${targetColor.name}.json`,
    JSON.stringify(content, null, 2)
  );
}

function writeSuccessColorEndpoint(color: RegistryScale) {
  const targetColor = color;
  const content: any = {
    $schema: "https://ui.shadcn.com/schema/registry-item.json",
    name: color.name,
    type: "registry:theme",
    cssVars: {
      light: {
        success: targetColor.light["10"].oklch,
        "success-foreground": targetColor.light["contrast"].oklch,
      },
      dark: {
        success: targetColor.dark["10"].oklch,
        "success-foreground": targetColor.dark["contrast"].oklch,
      },
    },
  };

  fs.writeFileSync(
    `${registryPath}success-${targetColor.name}.json`,
    JSON.stringify(content, null, 2)
  );
}

function writeWarningColorEndpoint(color: RegistryScale) {
  const targetColor = color;
  const content: any = {
    $schema: "https://ui.shadcn.com/schema/registry-item.json",
    name: color.name,
    type: "registry:theme",
    cssVars: {
      light: {
        warning: targetColor.light["10"].oklch,
        "warning-foreground": targetColor.light["contrast"].oklch,
      },
      dark: {
        warning: targetColor.dark["10"].oklch,
        "warning-foreground": targetColor.dark["contrast"].oklch,
      },
    },
  };

  fs.writeFileSync(
    `${registryPath}warning-${targetColor.name}.json`,
    JSON.stringify(content, null, 2)
  );
}

function writeInfoColorEndpoint(color: RegistryScale) {
  const targetColor = color;
  const content: any = {
    $schema: "https://ui.shadcn.com/schema/registry-item.json",
    name: color.name,
    type: "registry:theme",
    cssVars: {
      light: {
        info: targetColor.light["10"].oklch,
        "info-foreground": targetColor.light["contrast"].oklch,
      },
      dark: {
        info: targetColor.dark["10"].oklch,
        "info-foreground": targetColor.dark["contrast"].oklch,
      },
    },
  };

  fs.writeFileSync(
    `${registryPath}info-${targetColor.name}.json`,
    JSON.stringify(content, null, 2)
  );
}

for (const neutral of neutralColors) {
  writeBaseColorEndpoint(
    registryColors[neutral as keyof typeof registryColors] as RegistryScale
  );
}

for (const info of semanticColors.info) {
  writeInfoColorEndpoint(
    registryColors[info as keyof typeof registryColors] as RegistryScale
  );
}
for (const error of semanticColors.error) {
  writeErrorColorEndpoint(
    registryColors[error as keyof typeof registryColors] as RegistryScale
  );
}

for (const success of semanticColors.success) {
  writeSuccessColorEndpoint(
    registryColors[success as keyof typeof registryColors] as RegistryScale
  );
}

for (const warning of semanticColors.warning) {
  writeWarningColorEndpoint(
    registryColors[warning as keyof typeof registryColors] as RegistryScale
  );
}

//   :root {
//   --radius: 0.625rem;

//   --background: white
//   --foreground: oklch(0.145 0 0);

//   --card: oklch(1 0 0);
//   --card-foreground: oklch(0.145 0 0);

//   --popover: oklch(1 0 0);
//   --popover-foreground: oklch(0.145 0 0);

//   --primary: neutral-12, primary-9
//   --primary-foreground: contrast

//   --secondary: neutral-2
//   --secondary-foreground: oklch(0.205 0 0);

//   --muted: neutral-2
//   --muted-foreground: oklch(0.556 0 0);

//   --accent: oklch(0.97 0 0);
//   --accent-foreground: oklch(0.205 0 0);

//   --destructive: oklch(0.577 0.245 27.325);

//   --border: neutral-6
//   --input: neutral-7
//   --ring: neutral-8

//   --chart-1: oklch(0.646 0.222 41.116);
//   --chart-2: oklch(0.6 0.118 184.704);
//   --chart-3: oklch(0.398 0.07 227.392);
//   --chart-4: oklch(0.828 0.189 84.429);
//   --chart-5: oklch(0.769 0.188 70.08);
//
//   --sidebar: oklch(0.985 0 0);
//   --sidebar-foreground: oklch(0.145 0 0);
//   --sidebar-primary: oklch(0.205 0 0);
//   --sidebar-primary-foreground: oklch(0.985 0 0);
//   --sidebar-accent: oklch(0.97 0 0);
//   --sidebar-accent-foreground: oklch(0.205 0 0);
//   --sidebar-border: oklch(0.922 0 0);
//   --sidebar-ring: oklch(0.708 0 0);
// }
