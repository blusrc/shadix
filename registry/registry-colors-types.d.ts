export type RegistryColor = {
  stepRadix?: string;
  stepGeist?: string | null;
  hex: string;
  rgb: string;
  hsl: string;
  oklch: string;
};

export type RegistryScaleSteps = {
  [key: string]: RegistryColor;
};

export type RegistryScale = {
  name: string;
  light: RegistryScaleSteps;
  dark: RegistryScaleSteps;
};
