import { getT } from "@/lib/i18n/server";
import { translateMetadata } from "@/lib/i18n/translate";
import type { Metadata } from "next";
import { author, authorNames } from "@/content/site";

const baseMetadata: Metadata = {
  title: "Política de privacidade",
  description: "Quais dados o QA Lab coleta, para quê e como falar com o responsável.",
  alternates: { canonical: "/privacidade" },
};

export async function generateMetadata() {
  return translateMetadata(baseMetadata, await getT());
}

const UPDATED_AT = "2026-12-28";
const h2 = "font-display mt-10 text-2xl uppercase";
const p = "mt-3 leading-7 text-muted-foreground";

export default async function PrivacyPage() {
  const t = await getT();
  return <main className="mx-auto max-w-3xl px-5 py-14 sm:px-8 sm:py-20">
    <h1 className="font-display text-4xl uppercase leading-none sm:text-5xl">{t("Política de privacidade")}</h1>
    <p className={p}>{t("Atualizada em ")}{new Intl.DateTimeFormat(t.tag, { dateStyle: "long", timeZone: "UTC" }).format(new Date(`${UPDATED_AT}T12:00:00Z`))}.</p>

    <h2 className={h2}>{t("Quem é o responsável")}</h2>
    <p className={p}>{t("O QA Lab é um projeto editorial mantido por ")}{t(authorNames)}{t(". ")}{t(author.name)}{t(" responde pelo tratamento dos dados descritos aqui, nos termos da LGPD (Lei 13.709/2018).")}</p>

    <h2 className={h2}>{t("O que coletamos")}</h2>
    <p className={p}>{t("Nesta versão pública, o site ")}<strong>{t("não tem login nem comentários")}</strong>{t(", e não usamos cookies de publicidade. Só pedimos dados pessoais se você se cadastrar no desafio semanal ou na lista de interesse da mentoria.")}</p>
    <ul className="mt-3 list-disc space-y-2 pl-6 leading-7 text-muted-foreground">
      <li><strong>{t("Lista de interesse da mentoria.")}</strong> {t("Nome, e-mail, data da autorização e origem da visita, quando houver. Usamos esses dados só para avisar sobre turmas da mentoria, com base no seu consentimento. Eles ficam no Supabase, nosso banco de dados, até você pedir a exclusão ou a lista ser encerrada.")} {t("Para evitar abuso do formulário, guardamos por algumas horas um código gerado a partir do seu endereço IP, não o endereço em si.")}</li>
      <li><strong>{t("Desafio semanal.")}</strong> {t("Os mesmos dados da lista da mentoria, guardados no mesmo lugar. Usamos para enviar um desafio por semana, a solução dele e, de vez em quando, um convite para a mentoria. O envio pode passar por um serviço de newsletter, que recebe só o seu nome e o seu e-mail. Você pode sair quando quiser.")}</li>
      <li><strong>{t("Origem da visita.")}</strong> {t(" Se o link que trouxe você tiver parâmetros ")}<code>{t("utm_source")}</code>, <code>{t("utm_medium")}</code> {t(" ou ")}<code>{t("utm_campaign")}</code>{t(", guardamos esses valores no armazenamento local do seu navegador (")}<code>{t("localStorage")}</code>{t("). Eles só são enviados a nós se você fizer um desses cadastros, e você pode apagá-los limpando os dados do site.")}</li>
      <li><strong>{t("Estatísticas de visita.")}</strong> {t(" Usamos o Vercel Web Analytics para contar visitas: páginas vistas, site de origem, país, navegador e tipo de dispositivo. Ele não usa cookies e não identifica você; os números aparecem para nós só de forma agregada. Detalhes em vercel.com/docs/analytics/privacy-policy.")}</li>
      <li><strong>{t("Registros de acesso do provedor.")}</strong> {t(" O site roda na Vercel, que mantém logs técnicos de requisição (como endereço IP, data e página acessada) para segurança e operação da hospedagem. Veja a política da Vercel em vercel.com/legal/privacy-policy.")}</li>
    </ul>

    <h2 className={h2}>{t("Idioma e dados salvos neste navegador")}</h2>
    <p className={p}>{t("Usamos um cookie funcional chamado qa-lab-locale para lembrar sua escolha de idioma por até um ano. As notas de análise e o progresso dos percursos ficam no armazenamento local do seu navegador. Você pode exportar suas notas e apagar esses dados nas configurações do navegador. Esses recursos não exigem uma conta.")}</p>

    <h2 className={h2}>{t("Links externos")}</h2>
    <p className={p}>{t("O site tem links para LinkedIn, GitHub, YouTube e outros materiais de terceiros. Ao abri-los, valem as políticas de privacidade desses serviços.")}</p>

    <h2 className={h2}>{t("Seus direitos")}</h2>
    <p className={p}>{t("Pela LGPD você pode pedir confirmação de tratamento, acesso, correção ou eliminação de dados. Isso inclui sair do desafio semanal ou da lista da mentoria e apagar o seu cadastro a qualquer momento.")}</p>

    <h2 className={h2}>{t("Contato")}</h2>
    <p className={p}>{t("Fale com ")}{t(author.name)} {t(" pelo ")}<a href={author.links.linkedin} target="_blank" rel="noopener noreferrer" className="underline hover:text-brand-accent">{t("LinkedIn")}</a>.</p>

    <h2 className={h2}>{t("Mudanças")}</h2>
    <p className={p}>{t("Se o site passar a coletar mais dados (por exemplo, com contas de usuário), esta página será atualizada antes e a data acima mudará.")}</p>
  </main>;
}
