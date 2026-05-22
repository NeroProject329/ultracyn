"use client";

import { useEffect, useRef } from "react";
import {
  ArrowRight,
  BadgePercent,
  Building2,
  CheckCircle2,
  ClipboardCheck,
  FileCheck,
  Handshake,
  MessageCircle,
  Scale,
  ShieldCheck,
  Wallet,
} from "lucide-react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useWhatsApp } from "@/components/providers/WhatsAppProvider";

gsap.registerPlugin(ScrollTrigger);

const analysisItems = [
  {
    icon: ClipboardCheck,
    title: "Levantamento inicial",
    text: "Entendemos o seu momento financeiro e reunimos as informações necessárias para uma orientação mais precisa.",
  },
  {
    icon: Scale,
    title: "Avaliação de possibilidades",
    text: "As alternativas são analisadas com clareza, sem linguagem complicada e sem promessas irreais.",
  },
  {
    icon: FileCheck,
    title: "Direcionamento seguro",
    text: "Você recebe uma visão organizada dos próximos passos para decidir com mais tranquilidade.",
  },
];

const services = [
  {
    icon: Wallet,
    title: "Organização financeira",
    text: "Apoio para entender seu cenário atual e visualizar caminhos mais equilibrados.",
  },
  {
    icon: BadgePercent,
    title: "Negociação e regularização",
    text: "Consulta de possibilidades para acordos, condições especiais e regularização de pendências.",
  },
  {
    icon: ShieldCheck,
    title: "Atendimento protegido",
    text: "Processo conduzido com responsabilidade, privacidade e comunicação clara.",
  },
];

const method = [
  "Você solicita uma análise inicial",
  "Nossa equipe entende sua necessidade",
  "As informações são organizadas",
  "Você recebe orientação sobre os caminhos disponíveis",
];

export default function Sections() {
  const rootRef = useRef<HTMLDivElement | null>(null);
  const { loading, open } = useWhatsApp();

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;

    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (reduceMotion) return;

    const ctx = gsap.context(() => {
      gsap.utils.toArray<HTMLElement>("[data-reveal]").forEach((element) => {
        gsap.fromTo(
          element,
          { opacity: 0, y: 36 },
          {
            opacity: 1,
            y: 0,
            duration: 0.78,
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
    <div ref={rootRef}>
      <section id="analise" className="section analysis-section">
        <div className="container analysis-grid">
          <div data-reveal className="section-heading sticky-title">
            <span className="section-kicker">Análise consultiva</span>

            <h2>Uma abordagem séria para decisões financeiras.</h2>

            <p>
              O atendimento da UltraCyn começa pelo entendimento do seu cenário,
              para que as alternativas sejam avaliadas com responsabilidade e
              transparência.
            </p>
          </div>

          <div className="analysis-list">
            {analysisItems.map((item, index) => {
              const Icon = item.icon;

              return (
                <article key={item.title} data-reveal className="analysis-item">
                  <span className="analysis-number">
                    {String(index + 1).padStart(2, "0")}
                  </span>

                  <div className="analysis-icon">
                    <Icon size={24} />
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
      </section>

      <section id="servicos" className="section services-section">
        <div className="container">
          <div data-reveal className="section-heading center">
            <span className="section-kicker">Soluções</span>

            <h2>Atendimento financeiro com clareza e responsabilidade.</h2>

            <p>
              Serviços pensados para quem busca orientação, segurança e
              organização antes de tomar uma decisão.
            </p>
          </div>

          <div className="services-grid">
            {services.map((item) => {
              const Icon = item.icon;

              return (
                <article key={item.title} data-reveal className="service-card">
                  <div className="service-icon">
                    <Icon size={25} />
                  </div>

                  <h3>{item.title}</h3>
                  <p>{item.text}</p>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <section id="metodo" className="section method-section">
        <div className="container method-layout">
          <div data-reveal className="method-card">
            <div className="method-card-head">
              <Building2 size={26} />
              <span>Método UltraCyn</span>
            </div>

            {method.map((item, index) => (
              <div key={item} className="method-row">
                <strong>{String(index + 1).padStart(2, "0")}</strong>
                <p>{item}</p>
              </div>
            ))}
          </div>

          <div data-reveal className="method-copy">
            <span className="section-kicker light">Como funciona</span>

            <h2>Sem pressa, sem pressão e com orientação clara.</h2>

            <p>
              A UltraCyn não trabalha com promessas imediatas. O foco está em
              compreender o caso, organizar as possibilidades e apresentar um
              caminho responsável para o usuário.
            </p>

            <button
              type="button"
              className="btn-white"
              disabled={loading}
              onClick={() =>
                open(
                  "Olá! Quero entender como funciona o atendimento da UltraCyn."
                )
              }
            >
              Falar com atendimento
              <ArrowRight size={18} />
            </button>
          </div>
        </div>
      </section>

      <section id="contato" className="section contact-section">
        <div className="container">
          <div data-reveal className="contact-card">
            <div>
              <span className="section-kicker light">Consulta inicial</span>

              <h2>Quer uma orientação financeira mais clara?</h2>

              <p>
                Fale com a UltraCyn e solicite uma análise inicial para entender
                quais caminhos podem fazer sentido para o seu momento.
              </p>
            </div>

            <button
              type="button"
              className="btn-white large"
              disabled={loading}
              onClick={() =>
                open(
                  "Olá! Vim pelo site da UltraCyn e quero solicitar uma consulta inicial."
                )
              }
            >
              Chamar no WhatsApp
              <MessageCircle size={19} />
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}