import { units, unitBySymbol, formatNumber, convertData } from "./converter.mjs";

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

function convert() {
  const value = Number(amount.value);
  const base = system.value === "binary" ? 1024 : 1000;
  const source = unitBySymbol(from.value);
  const target = unitBySymbol(to.value);

  let converted;
  try {
    converted = convertData(value, from.value, to.value, system.value);
  } catch {
    result.textContent = "Introduce una cantidad válida";
    formula.textContent = "";
    return;
  }

  result.textContent = `${formatNumber(converted)} ${target.symbol}`;
  const steps = [`${formatNumber(value)} ${source.symbol}`, `× ${base}^${source.power}`];
  if (!source.bits && target.bits) steps.push("× 8");
  if (source.bits && !target.bits) steps.push("÷ 8");
  steps.push(`÷ ${base}^${target.power}`);
  formula.textContent = steps.join(" ");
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
