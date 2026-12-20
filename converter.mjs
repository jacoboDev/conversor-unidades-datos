export const units = [
  { symbol: "B", name: "Bytes", power: 0, bits: false },
  { symbol: "KB", name: "Kilobytes", power: 1, bits: false },
  { symbol: "MB", name: "Megabytes", power: 2, bits: false },
  { symbol: "GB", name: "Gigabytes", power: 3, bits: false },
  { symbol: "TB", name: "Terabytes", power: 4, bits: false },
  { symbol: "PB", name: "Petabytes", power: 5, bits: false },
  { symbol: "EB", name: "Exabytes", power: 6, bits: false },
  { symbol: "b", name: "Bits", power: 0, bits: true },
  { symbol: "Kb", name: "Kilobits", power: 1, bits: true },
  { symbol: "Mb", name: "Megabits", power: 2, bits: true },
  { symbol: "Gb", name: "Gigabits", power: 3, bits: true },
  { symbol: "Tb", name: "Terabits", power: 4, bits: true },
  { symbol: "Pb", name: "Petabits", power: 5, bits: true },
  { symbol: "Eb", name: "Exabits", power: 6, bits: true },
];

export function unitBySymbol(symbol) {
  return units.find((unit) => unit.symbol === symbol);
}

export function formatNumber(value) {
  if (!Number.isFinite(value)) return "—";
  if (value !== 0 && (Math.abs(value) < 0.000001 || Math.abs(value) >= 1e15)) {
    return value.toExponential(6);
  }
  return new Intl.NumberFormat("es-ES", { maximumFractionDigits: 10 }).format(value);
}

// Convierte entre unidades de bytes y de bits (1 B = 8 b).
// Los símbolos distinguen mayúsculas: "MB" son megabytes y "Mb" megabits.
// Lanza RangeError si la cantidad o las unidades no son válidas.
export function convertData(value, fromSymbol, toSymbol, system = "decimal") {
  if (!Number.isFinite(value) || value < 0) {
    throw new RangeError("Cantidad no válida");
  }
  const source = unitBySymbol(fromSymbol);
  const target = unitBySymbol(toSymbol);
  if (!source || !target) {
    throw new RangeError("Unidad desconocida");
  }
  const base = system === "binary" ? 1024 : 1000;
  const totalBits = value * base ** source.power * (source.bits ? 1 : 8);
  return totalBits / (base ** target.power * (target.bits ? 1 : 8));
}
