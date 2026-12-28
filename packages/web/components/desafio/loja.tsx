"use client";

import { useState } from "react";
import { Minus, Plus } from "lucide-react";
import { Icone } from "@/components/blog/qa-lab/arte";
import { useT } from "@/components/i18n/language-provider";
import { cupomValido, descontoDe, LIMITE, produtos, quantidadeDigitada, resumir, somar, type Carrinho, type ProdutoId } from "@/lib/desafio/loja";
import { message } from "@/lib/i18n/translate";

const TONS = ["tom-papel", "tom-salvia", "tom-bug"];
const reais = (valor: number) => valor.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });

function Quantidade({ nome, valor, onChange }: { nome: string; valor: number; onChange: (valor: number) => void }) {
  const t = useT();
  // Enquanto a pessoa apaga para digitar de novo, o campo pode ficar vazio.
  const [rascunho, setRascunho] = useState<string | null>(null);
  return <div className="ds-qtd">
    <button type="button" onClick={() => onChange(valor - 1)} disabled={valor <= 1} aria-label={message(t, "Diminuir {0}", nome)}><Minus aria-hidden="true" /></button>
    <input inputMode="numeric" maxLength={2} aria-label={message(t, "Quantidade de {0}", nome)} value={rascunho ?? String(valor)}
      onChange={(event) => {
        setRascunho(event.target.value);
        const numero = quantidadeDigitada(event.target.value);
        if (numero !== null) onChange(numero);
      }}
      onBlur={() => setRascunho(null)} />
    <button type="button" onClick={() => onChange(valor + 1)} disabled={valor >= LIMITE} aria-label={message(t, "Aumentar {0}", nome)}><Plus aria-hidden="true" /></button>
  </div>;
}

export function Loja() {
  const t = useT();
  const [carrinho, setCarrinho] = useState<Carrinho>({});
  const [cupom, setCupom] = useState("");
  const [desconto, setDesconto] = useState<number | null>(null);
  const [erroCupom, setErroCupom] = useState(false);
  const itens = produtos.filter((produto) => carrinho[produto.id]);
  const resumo = resumir(carrinho, desconto);

  const mudar = (id: ProdutoId, quantidade: number) => setCarrinho((atual) => ({ ...atual, [id]: quantidade }));
  const limparCupom = () => { setDesconto(null); setCupom(""); setErroCupom(false); };
  function remover(id: ProdutoId) {
    if (itens.length === 1) limparCupom();
    mudar(id, 0);
  }
  function aplicar(event: React.FormEvent) {
    event.preventDefault();
    const valido = cupomValido(cupom);
    setErroCupom(!valido);
    setDesconto(valido ? descontoDe(somar(carrinho)) : null);
  }

  return <section id="loja" aria-labelledby="loja-title" className="ds-loja">
    <div className="ds-vitrine">
      <h2 id="loja-title" className="so-leitor">{t("Produtos")}</h2>
      <ul>{produtos.map((produto, index) => {
        const quantidade = carrinho[produto.id] ?? 0;
        return <li key={produto.id} className={`bloco ds-produto ${TONS[index]}`}>
          <Icone nome={produto.icone} className="ds-icone" />
          <h3>{t(produto.nome)}</h3>
          <p>{reais(produto.preco)}</p>
          <button type="button" className="botao" disabled={quantidade >= LIMITE} onClick={() => mudar(produto.id, quantidade + 1)} aria-label={message(t, "Adicionar {0}", t(produto.nome))}>{t("Adicionar")}</button>
        </li>;
      })}</ul>
    </div>

    <div className="ds-carrinho">
      <h2>{t("Seu carrinho")}</h2>
      {itens.length === 0 ? <p>{t("Está vazio. Adicione um produto para começar a investigar.")}</p> : <>
        <ul className="ds-itens">{itens.map((produto) => {
          const quantidade = carrinho[produto.id] ?? 0;
          return <li key={produto.id}>
            <div className="ds-linha"><strong>{t(produto.nome)}</strong><span>{reais(produto.preco * quantidade)}</span></div>
            <div className="ds-linha">
              <Quantidade nome={t(produto.nome)} valor={quantidade} onChange={(valor) => mudar(produto.id, valor)} />
              <button type="button" className="ds-texto" onClick={() => remover(produto.id)} aria-label={message(t, "Remover {0}", t(produto.nome))}>{t("Remover")}</button>
            </div>
          </li>;
        })}</ul>

        {desconto === null ? <form onSubmit={aplicar} className="ds-cupom">
          <label htmlFor="cupom">{t("Cupom")}</label>
          <div><input id="cupom" value={cupom} maxLength={20} autoComplete="off" aria-invalid={erroCupom} aria-describedby={erroCupom ? "cupom-erro" : undefined} onChange={(event) => { setCupom(event.target.value); setErroCupom(false); }} /><button type="submit" className="botao">{t("Aplicar")}</button></div>
          {erroCupom && <p id="cupom-erro" role="alert" className="ds-erro">{t("Esse cupom não existe.")}</p>}
        </form> : <div className="ds-linha ds-cupom-ok"><span>{t("Cupom QA10 aplicado")}</span><button type="button" className="ds-texto" onClick={limparCupom}>{t("Tirar cupom")}</button></div>}

        <dl className="ds-resumo" aria-live="polite">
          <div><dt>{t("Produtos")}</dt><dd data-testid="produtos">{reais(resumo.soma)}</dd></div>
          {desconto !== null && <div><dt>{t("Desconto")}</dt><dd data-testid="desconto">- {reais(resumo.desconto)}</dd></div>}
          <div><dt>{t("Frete")}</dt><dd data-testid="frete">{resumo.frete ? reais(resumo.frete) : t("Grátis")}</dd></div>
          <div className="ds-total"><dt>{t("Total")}</dt><dd data-testid="total">{reais(resumo.total)}</dd></div>
        </dl>
      </>}
      <p className="ds-aviso">{t("Loja de treino: nada é vendido nem cobrado.")}</p>
    </div>
  </section>;
}
