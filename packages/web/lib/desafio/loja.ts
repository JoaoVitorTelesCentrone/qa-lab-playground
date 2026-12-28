// Desafio 1: a loja com 3 bugs. Módulo puro; a tela só chama estas funções.
//
// Os desvios são plantados e aparecem com `bugs = true`:
//   1. frete: a compra de exatamente R$ 100 paga frete (usa > em vez de >=)
//   2. cupom: o desconto fica congelado no valor de quando o cupom foi aplicado
//   3. quantidade: os botões respeitam o limite, mas o campo aceita mais de 5
// Mexeu aqui? Atualize a solução em docs/desafio-da-semana/EMAILS.md.

export const produtos = [
  { id: "ampulheta", nome: "Ampulheta", preco: 30, icone: "ampulheta" },
  { id: "termometro", nome: "Termômetro", preco: 40, icone: "termometro" },
  { id: "microscopio", nome: "Microscópio", preco: 80, icone: "microscopio" },
] as const;

export type ProdutoId = (typeof produtos)[number]["id"];
export type Carrinho = Partial<Record<ProdutoId, number>>;

export const LIMITE = 5;
export const FRETE = 15;
export const FRETE_GRATIS = 100;
export const CUPOM = "QA10";
const TAXA = 0.1;

export const somar = (carrinho: Carrinho) =>
  produtos.reduce((total, produto) => total + produto.preco * (carrinho[produto.id] ?? 0), 0);

export const cupomValido = (texto: string) => texto.trim().toUpperCase() === CUPOM;
export const descontoDe = (valor: number) => Math.round(valor * TAXA * 100) / 100;

/** `descontoAplicado` é o valor calculado quando a pessoa usou o cupom; null sem cupom. */
export function resumir(carrinho: Carrinho, descontoAplicado: number | null, bugs = true) {
  const soma = somar(carrinho);
  const desconto = descontoAplicado === null ? 0 : bugs ? Math.min(descontoAplicado, soma) : descontoDe(soma);
  const base = soma - desconto;
  const gratis = bugs ? base > FRETE_GRATIS : base >= FRETE_GRATIS;
  const frete = soma === 0 || gratis ? 0 : FRETE;
  return { soma, desconto, frete, total: base + frete };
}

/** Quantidade digitada no campo. Devolve null quando não dá para usar o texto. */
export function quantidadeDigitada(texto: string, bugs = true) {
  const numero = Number.parseInt(texto, 10);
  if (!Number.isFinite(numero) || numero < 1) return null;
  return Math.min(numero, bugs ? 99 : LIMITE);
}
