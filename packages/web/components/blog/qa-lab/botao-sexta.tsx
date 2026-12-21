"use client";

import { useEffect, useRef, useState } from "react";
import { Icone, Pontilhado } from "./arte";
import { Grito } from "./grito";

/** Rola até o toast se o botão de fechar estiver fora da janela. */
function mostrarInteiro(fechar: HTMLButtonElement | null) {
  const toast = fechar?.offsetParent;
  if (!fechar || !(toast instanceof HTMLElement) || !toast.offsetParent) return;
  // Medidas de offset ignoram a animação de entrada, que começa encolhida.
  const topo = toast.offsetParent.getBoundingClientRect().top + toast.offsetTop;
  const fim = topo + fechar.offsetTop + fechar.offsetHeight;
  if (topo < 0 || fim > window.innerHeight) window.scrollBy({ top: topo });
}

/**
 * O painel com o botão da sexta e o toast que ele abre. O toast se posiciona
 * pela seção da abertura (.abertura), para cobrir a tela inteira no computador.
 */
export function BotaoSexta() {
  const [gritou, setGritou] = useState(false);
  const botao = useRef<HTMLButtonElement>(null);
  const sair = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!gritou) return;
    const origem = botao.current;
    sair.current?.focus({ preventScroll: true });
    mostrarInteiro(sair.current);
    function tecla(evento: KeyboardEvent) {
      if (evento.key === "Escape") setGritou(false);
      // O toast só tem um controle: prender o foco é mantê-lo nele.
      if (evento.key === "Tab") {
        evento.preventDefault();
        sair.current?.focus();
      }
    }
    document.addEventListener("keydown", tecla);
    return () => {
      document.removeEventListener("keydown", tecla);
      origem?.focus({ preventScroll: true });
    };
  }, [gritou]);

  return <>
    <div className="bloco tom-bug sexta-painel">
      <Pontilhado />
      <Icone nome="besouro-escuro" className="sexta-besouro" urgente />
      <button ref={botao} type="button" className="sexta" aria-haspopup="dialog" onClick={() => setGritou(true)}>
        <Grito as="span" linhas={["Clique aqui", "se você odeia", "deploy de", "sexta"]} />
      </button>
    </div>
    {gritou && (
      <div role="alertdialog" aria-modal="true" aria-labelledby="berro-texto" className="bloco tom-papel berro">
        <Pontilhado />
        <Icone nome="besouro-escuro" className="berro-besouro" urgente />
        <div id="berro-texto" className="berro-texto">
          <Grito as="p" linhas={["Pior que isso", "só QA que", "tem medo de", "testar em", "produção"]} />
        </div>
        <button ref={sair} type="button" className="botao" onClick={() => setGritou(false)}>Tá, confesso</button>
      </div>
    )}
  </>;
}
