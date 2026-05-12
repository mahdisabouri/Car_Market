export interface Spec {
  label: string;
  value: number;
  unit: string;
  decimals?: number;
}

export const specifications: Spec[] = [
  { label: "ACCELERATION 0-60", value: 3.2, unit: "seconds", decimals: 1 },
  { label: "TOP SPEED", value: 195, unit: "mph" },
  { label: "HORSEPOWER", value: 617, unit: "hp" },
  { label: "TORQUE", value: 553, unit: "lb-ft" },
];