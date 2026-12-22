import type { ReactNode, CSSProperties, ChangeEvent } from 'react';
export type NomeIcone = 'tubo-quebrado' | 'ampulheta' | 'microscopio' | 'placa' | 'codigo' | 'termometro' | 'pipeta' | 'ciclo' | 'besouro' | 'besouro-escuro' | 'frasco' | 'frasco-corte' | 'estante' | 'especime';
export interface BotaoProps { /** claro sobre fundo escuro, escuro sobre salvia e papel */ tom?: 'claro' | 'escuro'; /** Nome para leitor de tela, quando o texto sozinho não basta */ rotulo?: string; href?: string; type?: 'button' | 'submit'; disabled?: boolean; onClick?: () => void; children: ReactNode }
export interface CampoProps { rotulo: string; type?: string; name?: string; value?: string; defaultValue?: string; required?: boolean; autoComplete?: string; /** O que deu errado e como corrigir */ erro?: string; onChange?: (e: ChangeEvent<HTMLInputElement>) => void }
export interface FiltroProps { rotulo: string; opcoes: string[]; valor?: string; aoMudar?: (opcao: string) => void }
export interface GritoProps { /** Uma linha por item. Cada uma cresce até encher a largura */ linhas: string[]; as?: 'h1' | 'h2' | 'h3' | 'p' | 'div' | 'blockquote'; cor?: string; className?: string }
export interface FitaProps { /** claro troca o âmbar por tinta */ tom?: 'claro'; as?: string; children: ReactNode }
export interface CapaArtigoProps { linhas: string[]; faixa: string; autor: string; tema: string; icone?: NomeIcone }
export interface ComparacaoProps { errado: string; rotuloErrado: string; certo: string; rotuloCerto: string; faixa: string }
export interface ProgressoLeituraProps { /** De 0 a 1 */ valor: number }
export interface AchadoProps { grito?: string; children: ReactNode }
export interface IconeProps { nome: NomeIcone; /** Largura em px, no mínimo 72 para os ícones de tema */ tamanho?: number; alt?: string; style?: CSSProperties }
export interface TexturaProps { tipo?: 'milimetrado' | 'milimetrado-salvia' | 'pontilhado' | 'cultura'; as?: string; className?: string; style?: CSSProperties; children?: ReactNode }
export interface ReguaProps {}
export interface CabecalhoProps { href?: string; links: { texto: string; href: string; atual?: boolean }[] }
export interface LinhaArtigoProps { titulo: string; tema: string; minutos: number; href: string; icone?: NomeIcone }
export interface CartaoProjetoProps { titulo: string; icone: NomeIcone; href: string; acao: string; /** Um por seção */ principal?: boolean; children: ReactNode }
export interface TesteDeLimiteProps { casos: { valor: number | string; espera: string; saiu: string; bug?: boolean }[]; rodados?: (number | string)[]; aoTestar?: (valor: number | string) => void }
export interface CitacaoProps { linhas: string[]; aoCopiar?: () => void }
export interface BlocoCodigoProps { rotulo?: string; children: string }
export interface NewsletterProps { linhas: string[]; children: ReactNode; aoAssinar?: (email: string) => void }
export declare function Grito(props: GritoProps): JSX.Element;
export declare function Fita(props: FitaProps): JSX.Element;
export declare function CapaArtigo(props: CapaArtigoProps): JSX.Element;
export declare function Comparacao(props: ComparacaoProps): JSX.Element;
export declare function TesteDeLimite(props: TesteDeLimiteProps): JSX.Element;
export declare function Achado(props: AchadoProps): JSX.Element;
export declare function Citacao(props: CitacaoProps): JSX.Element;
export declare function BlocoCodigo(props: BlocoCodigoProps): JSX.Element;
export declare function LinhaArtigo(props: LinhaArtigoProps): JSX.Element;
export declare function CartaoProjeto(props: CartaoProjetoProps): JSX.Element;
export declare function Botao(props: BotaoProps): JSX.Element;
export declare function Campo(props: CampoProps): JSX.Element;
export declare function Filtro(props: FiltroProps): JSX.Element;
export declare function Icone(props: IconeProps): JSX.Element;
export declare function Textura(props: TexturaProps): JSX.Element;
export declare function Regua(props: ReguaProps): JSX.Element;
export declare function ProgressoLeitura(props: ProgressoLeituraProps): JSX.Element;
export declare function Cabecalho(props: CabecalhoProps): JSX.Element;
export declare function Newsletter(props: NewsletterProps): JSX.Element;
