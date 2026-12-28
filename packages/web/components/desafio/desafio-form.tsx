"use client";

import { useState } from "react";
import Link from "next/link";
import { useT } from "@/components/i18n/language-provider";
import { storedAttribution } from "@/lib/product/attribution";

type Attribution = { source: string | null; medium: string | null; campaign: string | null };

/** Cadastro do desafio semanal. `primeiroDesafio` libera o link logo depois do envio. */
export function DesafioForm({ titulo, attribution, primeiroDesafio }: { titulo: string; attribution?: Attribution; primeiroDesafio?: string }) {
  const t = useT();
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [done, setDone] = useState(false);

  async function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (busy) return;
    setBusy(true);
    setError("");
    const daUrl = attribution && (attribution.source || attribution.medium || attribution.campaign);
    try {
      const response = await fetch("/api/v1/mentorship/waitlist", {
        method: "POST",
        headers: { "content-type": "application/json" },
        // O aviso logo acima do botão diz o que a pessoa vai receber.
        body: JSON.stringify({ list: "desafio", fullName, email, acceptedContact: true, attribution: daUrl ? attribution : storedAttribution() }),
      });
      const payload = await response.json().catch(() => null);
      if (!response.ok || payload?.data?.registered !== true) throw new Error(payload?.error?.message ?? "Não foi possível fazer o cadastro. Tente de novo.");
      setDone(true);
    } catch (cause) {
      setError(cause instanceof Error ? cause.message : "A conexão falhou. Tente novamente.");
    } finally {
      setBusy(false);
    }
  }

  if (done) return <div role="status" className="ds-form">
    <h2>{t(primeiroDesafio ? "Pronto. O primeiro é seu." : "Pronto. Você está na lista.")}</h2>
    <p>{t(primeiroDesafio ? "O desafio 1 já está aberto. Os próximos chegam no seu e-mail, um por semana." : "O próximo desafio chega no seu e-mail.")}</p>
    {primeiroDesafio && <Link href={primeiroDesafio} className="botao">{t("Abrir o desafio 1")}</Link>}
  </div>;

  return <form onSubmit={submit} className="ds-form">
    <h2>{titulo}</h2>
    <label htmlFor="desafio-nome">{t("Seu nome")}</label>
    <input id="desafio-nome" name="fullName" autoComplete="name" required minLength={2} maxLength={80} value={fullName} onChange={(event) => setFullName(event.target.value)} />
    <label htmlFor="desafio-email">{t("Seu e-mail")}</label>
    <input id="desafio-email" name="email" type="email" inputMode="email" autoComplete="email" required maxLength={254} value={email} onChange={(event) => setEmail(event.target.value)} />
    <p className="ds-aviso">{t("Você recebe um desafio por semana e, de vez em quando, um convite para a mentoria. É grátis e dá para sair quando quiser.")} <Link href="/privacidade">{t("Política de privacidade")}</Link></p>
    <button type="submit" disabled={busy} className="botao">{t(busy ? "Enviando..." : "Quero o desafio")}</button>
    {error && <p role="alert" className="ds-erro">{t(error)}</p>}
  </form>;
}
