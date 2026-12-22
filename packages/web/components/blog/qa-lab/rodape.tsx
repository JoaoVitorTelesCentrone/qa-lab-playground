import { authorNames, qaLab } from "@/content/site";
import { Icone, Pontilhado } from "./arte";
import { Grito } from "./grito";
import { LinkExterno } from "./link-externo";

export function Rodape() {
  return (
    <footer className="bloco rodape">
      <Pontilhado />
      <Icone nome="besouro-escuro" className="rodape-besouro" />
      <div className="miolo rodape-chamada">
        <Grito linhas={["Achou um", "bug aqui?"]} />
        <LinkExterno href={qaLab.linkedin} className="botao">Conta pra gente</LinkExterno>
      </div>
      <div className="rodape-base">
        <div className="miolo">
          <span>QA Lab, por {authorNames}</span>
          <span className="rodape-links">
            <LinkExterno href={qaLab.linkedin}>LinkedIn</LinkExterno>
          </span>
        </div>
      </div>
    </footer>
  );
}
