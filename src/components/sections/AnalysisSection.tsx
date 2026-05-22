"use client";

import { useEffect, useRef } from "react";
import {
  ClipboardCheck,
  FileSearch,
  MessageCircle,
  ShieldCheck,
} from "lucide-react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useWhatsApp } from "@/components/providers/WhatsAppProvider";

gsap.registerPlugin(ScrollTrigger);

const items = [
  {
    icon: FileSearch,
    title: "Entendimento do seu momento",
    text: "Antes de qualquer orientação, entendemos sua situação atual para indicar caminhos mais adequados.",
  },
  {
    icon: ClipboardCheck,
    title: "Opções apresentadas com clareza",
    text: "Você recebe uma explicação simples sobre possibilidades, prazos e próximos passos.",
  },
  {
    icon: ShieldCheck,
    title: "Processo seguro e reservado",
    text: "Suas informações são tratadas com responsabilidade durante todo o atendimento.",
  },
];

export default function AnalysisSection() {
  const rootRef = useRef<HTMLElement | null>(null);
  const { loading, open } = useWhatsApp();

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;

    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (reduceMotion) return;

    const ctx = gsap.context(() => {
      gsap.utils.toArray<HTMLElement>("[data-analysis]").forEach((element) => {
        gsap.fromTo(
          element,
          { opacity: 0, y: 34 },
          {
            opacity: 1,
            y: 0,
            duration: 0.8,
            ease: "power3.out",
            scrollTrigger: {
              trigger: element,
              start: "top 84%",
            },
          }
        );
      });
    }, root);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={rootRef} className="analysis-section">
      <div className="container analysis-shell">
        <div data-analysis className="analysis-copy">
          <span className="section-kicker">Análise personalizada</span>

          <h2>
            Cada situação financeira pede uma orientação diferente.
          </h2>

          <p>
            A Deltorix atua com atendimento consultivo para entender o seu
            cenário, organizar as informações e apresentar possibilidades de
            forma clara, humana e segura.
          </p>

          <button
            type="button"
            className="analysis-button"
            disabled={loading}
            onClick={() =>
              open(
                "Olá! Vim pelo site da Deltorix e quero fazer uma análise financeira personalizada."
              )
            }
          >
            <MessageCircle size={18} />
            Solicitar análise
          </button>
        </div>

        <div data-analysis className="analysis-card">
          <div className="analysis-card-header">
            <span>Etapas da orientação</span>
            <strong>01 — 03</strong>
          </div>

          <div className="analysis-list">
            {items.map((item, index) => {
              const Icon = item.icon;

              return (
                <article key={item.title} className="analysis-item">
                  <div className="analysis-number">
                    {String(index + 1).padStart(2, "0")}
                  </div>

                  <div className="analysis-icon">
                    <Icon size={21} />
                  </div>

                  <div>
                    <h3>{item.title}</h3>
                    <p>{item.text}</p>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}