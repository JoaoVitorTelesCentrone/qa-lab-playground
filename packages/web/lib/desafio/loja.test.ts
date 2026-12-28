import { expect, test } from "bun:test";
import { cupomValido, descontoDe, quantidadeDigitada, resumir, somar, type Carrinho } from "./loja";

const cem: Carrinho = { ampulheta: 2, termometro: 1 };

test("bug 1: só a compra de exatamente R$ 100 erra o frete", () => {
  expect(somar(cem)).toBe(100);
  expect(resumir(cem, null).frete).toBe(15);
  expect(resumir(cem, null, false).frete).toBe(0);
  for (const carrinho of [{ microscopio: 1 }, { ampulheta: 1, microscopio: 1 }, {}]) {
    expect(resumir(carrinho, null)).toEqual(resumir(carrinho, null, false));
  }
});

test("bug 2: o desconto não acompanha o carrinho depois de aplicado", () => {
  const aplicado = descontoDe(somar({ microscopio: 1 }));
  expect(aplicado).toBe(8);
  // Sem mexer no carrinho, o valor está certo.
  expect(resumir({ microscopio: 1 }, aplicado)).toEqual(resumir({ microscopio: 1 }, aplicado, false));
  expect(resumir({ microscopio: 2 }, aplicado).desconto).toBe(8);
  expect(resumir({ microscopio: 2 }, aplicado, false).desconto).toBe(16);
});

test("bug 3: o campo aceita mais de 5 unidades", () => {
  expect(quantidadeDigitada("6")).toBe(6);
  expect(quantidadeDigitada("6", false)).toBe(5);
  expect(quantidadeDigitada("5")).toBe(5);
  for (const texto of ["", "0", "-2", "abc"]) expect(quantidadeDigitada(texto)).toBeNull();
});

test("o desconto congelado nunca deixa o total negativo", () => {
  expect(resumir({ ampulheta: 1 }, 40).total).toBe(15);
});

test("cupom ignora espaço e caixa", () => {
  expect(cupomValido(" qa10 ")).toBe(true);
  expect(cupomValido("QA20")).toBe(false);
});
