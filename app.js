const units = [
  { symbol: "B", name: "Bytes", power: 0 },
  { symbol: "KB", name: "Kilobytes", power: 1 },
  { symbol: "MB", name: "Megabytes", power: 2 },
  { symbol: "GB", name: "Gigabytes", power: 3 },
  { symbol: "TB", name: "Terabytes", power: 4 },
  { symbol: "PB", name: "Petabytes", power: 5 },
  { symbol: "EB", name: "Exabytes", power: 6 },
];

const amount = document.querySelector("#amount");
const from = document.querySelector("#from");
const to = document.querySelector("#to");
const system = document.querySelector("#system");
const result = document.querySelector("#result");
const formula = document.querySelector("#formula");
const message = document.querySelector("#message");

for (const unit of units) {
  from.add(new Option(`${unit.name} (${unit.symbol})`, unit.symbol));
  to.add(new Option(`${unit.name} (${unit.symbol})`, unit.symbol));
}
from.value = "MB";
to.value = "GB";

function unitBySymbol(symbol) {
  return units.find((unit) => unit.symbol === symbol);
}

function formatNumber(value) {
  if (!Number.isFinite(value)) return "—";
  if (value !== 0 && (Math.abs(value) < 0.000001 || Math.abs(value) >= 1e15)) {
    return value.toExponential(6);
  }
  return new Intl.NumberFormat("es-ES", { maximumFractionDigits: 10 }).format(value);
}

function convert() {
  const value = Number(amount.value);
  const base = system.value === "binary" ? 1024 : 1000;
  const source = unitBySymbol(from.value);
  const target = unitBySymbol(to.value);

  if (!Number.isFinite(value) || value < 0) {
    result.textContent = "Introduce una cantidad válida";
    formula.textContent = "";
    return;
  }

  const bytes = value * base ** source.power;
  const converted = bytes / base ** target.power;
  result.textContent = `${formatNumber(converted)} ${target.symbol}`;
  formula.textContent = `${formatNumber(value)} ${source.symbol} × ${base}^${source.power} ÷ ${base}^${target.power}`;
  message.textContent = "";
}

document.querySelector("#swap").addEventListener("click", () => {
  [from.value, to.value] = [to.value, from.value];
  convert();
});

document.querySelector("#copy").addEventListener("click", async () => {
  try {
    await navigator.clipboard.writeText(result.textContent);
    message.textContent = "Resultado copiado.";
  } catch {
    message.textContent = "No se pudo copiar automáticamente.";
  }
});

for (const element of [amount, from, to, system]) {
  element.addEventListener("input", convert);
  element.addEventListener("change", convert);
}

convert();
