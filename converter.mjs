export const units = [
  { symbol: "B", name: "Bytes", power: 0 },
  { symbol: "KB", name: "Kilobytes", power: 1 },
  { symbol: "MB", name: "Megabytes", power: 2 },
  { symbol: "GB", name: "Gigabytes", power: 3 },
  { symbol: "TB", name: "Terabytes", power: 4 },
  { symbol: "PB", name: "Petabytes", power: 5 },
  { symbol: "EB", name: "Exabytes", power: 6 },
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

// Devuelve el valor convertido. Lanza RangeError si la cantidad o las unidades no son válidas.
export function convertBytes(value, fromSymbol, toSymbol, system = "decimal") {
  if (!Number.isFinite(value) || value < 0) {
    throw new RangeError("Cantidad no válida");
  }
  const source = unitBySymbol(fromSymbol);
  const target = unitBySymbol(toSymbol);
  if (!source || !target) {
    throw new RangeError("Unidad desconocida");
  }
  const base = system === "binary" ? 1024 : 1000;
  const bytes = value * base ** source.power;
  return bytes / base ** target.power;
}