import { test, describe } from "node:test";
import assert from "node:assert/strict";
import { convertBytes, formatNumber, unitBySymbol, units } from "./converter.mjs";

const closeTo = (actual, expected, epsilon = 1e-9) =>
  assert.ok(
    Math.abs(actual - expected) <= epsilon,
    `se esperaba ${expected} y se obtuvo ${actual}`
  );

describe("convertBytes: caso exitoso", () => {
  test("MB → GB en sistema decimal", () => {
    assert.equal(convertBytes(1500, "MB", "GB", "decimal"), 1.5);
  });

  test("MB → GB en sistema binario", () => {
    assert.equal(convertBytes(1024, "MB", "GB", "binary"), 1);
    assert.equal(convertBytes(512, "MB", "GB", "binary"), 0.5);
  });

  test("conversión hacia una unidad más pequeña", () => {
    assert.equal(convertBytes(2, "GB", "MB", "decimal"), 2000);
    assert.equal(convertBytes(2, "GB", "MB", "binary"), 2048);
  });

  test("decimal y binario dan resultados distintos", () => {
    assert.equal(convertBytes(1, "GB", "MB", "decimal"), 1000);
    assert.equal(convertBytes(1, "GB", "MB", "binary"), 1024);
  });

  test("cantidades fraccionarias", () => {
    closeTo(convertBytes(0.5, "GB", "MB", "decimal"), 500);
  });
});

describe("convertBytes: casos límite", () => {
  test("misma unidad de origen y destino devuelve el mismo valor", () => {
    assert.equal(convertBytes(42, "MB", "MB", "decimal"), 42);
    assert.equal(convertBytes(42, "MB", "MB", "binary"), 42);
  });

  test("cero se queda en cero", () => {
    assert.equal(convertBytes(0, "TB", "B", "decimal"), 0);
  });

  test("extremos de la escala: B ↔ EB", () => {
    assert.equal(convertBytes(1e18, "B", "EB", "decimal"), 1);
    assert.equal(convertBytes(1, "EB", "B", "decimal"), 1e18);
    assert.equal(convertBytes(1, "EB", "B", "binary"), 1024 ** 6);
  });

  test("ida y vuelta conserva el valor", () => {
    const there = convertBytes(123.456, "MB", "PB", "binary");
    closeTo(convertBytes(there, "PB", "MB", "binary"), 123.456, 1e-6);
  });

  test("cualquier sistema distinto de 'binary' se trata como decimal", () => {
    assert.equal(convertBytes(1, "KB", "B"), 1000);
    assert.equal(convertBytes(1, "KB", "B", "otro"), 1000);
  });

  test("rechaza cantidades negativas", () => {
    assert.throws(() => convertBytes(-1, "MB", "GB", "decimal"), RangeError);
  });

  test("rechaza NaN e Infinity", () => {
    assert.throws(() => convertBytes(NaN, "MB", "GB", "decimal"), RangeError);
    assert.throws(() => convertBytes(Infinity, "MB", "GB", "decimal"), RangeError);
  });

  test("rechaza valores que no son números (por ejemplo, cadenas)", () => {
    assert.throws(() => convertBytes("5", "MB", "GB", "decimal"), RangeError);
  });

  test("rechaza símbolos de unidad inexistentes", () => {
    assert.throws(() => convertBytes(1, "XB", "GB", "decimal"), RangeError);
    assert.throws(() => convertBytes(1, "MB", "ZB", "decimal"), RangeError);
  });
});

describe("formatNumber", () => {
  test("formatea con la configuración regional es-ES", () => {
    assert.equal(formatNumber(1.5), "1,5");
    assert.equal(formatNumber(1234567), "1.234.567");
  });

  test("cero se muestra como 0, sin notación exponencial", () => {
    assert.equal(formatNumber(0), "0");
  });

  test("valores muy pequeños pasan a notación exponencial", () => {
    assert.equal(formatNumber(0.0000005), "5.000000e-7");
  });

  test("valores muy grandes pasan a notación exponencial", () => {
    assert.equal(formatNumber(1e15), "1.000000e+15");
  });

  test("el umbral inferior (1e-6) todavía no usa notación exponencial", () => {
    assert.ok(!formatNumber(0.000001).includes("e"));
  });

  test("valores no finitos devuelven un guion largo", () => {
    assert.equal(formatNumber(NaN), "—");
    assert.equal(formatNumber(Infinity), "—");
    assert.equal(formatNumber(-Infinity), "—");
  });

  test("limita a 10 decimales", () => {
    assert.equal(formatNumber(1 / 3), "0,3333333333");
  });
});

describe("unitBySymbol / units", () => {
  test("encuentra una unidad por su símbolo", () => {
    assert.deepEqual(unitBySymbol("GB"), { symbol: "GB", name: "Gigabytes", power: 3 });
  });

  test("devuelve undefined para un símbolo desconocido", () => {
    assert.equal(unitBySymbol("XB"), undefined);
  });

  test("las potencias son consecutivas desde 0", () => {
    assert.deepEqual(units.map((u) => u.power), [0, 1, 2, 3, 4, 5, 6]);
  });
});