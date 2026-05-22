"use client";

import { useEffect, useMemo, useRef } from "react";
import {
  ArrowRight,
  CheckCircle2,
  Lock,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import gsap from "gsap";
import { useWhatsApp } from "@/components/providers/WhatsAppProvider";

export default function Hero() {
  const rootRef = useRef<HTMLElement | null>(null);
  const { loading, open } = useWhatsApp();

  const message = useMemo(
    () =>
      "Olá! Vim pelo site da UltraCyn e quero solicitar uma análise financeira.",
    []
  );

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;

    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (reduceMotion) return;

    const ctx = gsap.context(() => {
      gsap.set("[data-hero-left]", { opacity: 0, y: 30 });
      gsap.set("[data-hero-right]", { opacity: 0, scale: 0.95, y: 22 });

      gsap
        .timeline({ defaults: { ease: "power3.out" } })
        .to("[data-hero-right]", {
          opacity: 1,
          scale: 1,
          y: 0,
          duration: 1,
        })
        .to(
          "[data-hero-left]",
          {
            opacity: 1,
            y: 0,
            duration: 0.82,
            stagger: 0.08,
          },
          "-=0.72"
        );
    }, root);

    return () => ctx.revert();
  }, []);

  return (
    <section id="inicio" ref={rootRef} className="hero-section">
      <div className="container hero-grid">
        <div className="hero-left">
          <div data-hero-left className="hero-index">
            <span>01</span>
            <i />
            <strong>Atendimento financeiro consultivo</strong>
          </div>

          <h1 data-hero-left>
            Decisões financeiras com mais clareza e direção.
          </h1>

          <p data-hero-left>
            A UltraCyn oferece uma experiência de atendimento online para quem
            busca entender possibilidades, organizar o cenário financeiro e
            avançar com mais segurança.
          </p>

          <div data-hero-left className="hero-actions">
            <button
              type="button"
              className="btn-primary"
              disabled={loading}
              onClick={() => open(message)}
            >
              Solicitar análise
              <ArrowRight size={18} />
            </button>

            <button
              type="button"
              className="btn-secondary"
              onClick={() =>
                document
                  .getElementById("analise")
                  ?.scrollIntoView({ behavior: "smooth" })
              }
            >
              Ver abordagem
            </button>
          </div>

          <div data-hero-left className="hero-trust">
            <span>
              <ShieldCheck size={17} />
              Processo seguro
            </span>

            <span>
              <Lock size={17} />
              Dados protegidos
            </span>

            <span>
              <CheckCircle2 size={17} />
              Orientação clara
            </span>
          </div>
        </div>

        <div data-hero-right className="hero-visual-wrap">
          <div className="hero-visual-card">
            <div className="hero-visual-bg">
              <img
                src="/img/womancelular.png"
                alt="Atendimento financeiro UltraCyn"
                className="hero-woman"
                loading="eager"
              />
            </div>
          </div>

          <div className="hero-floating-card hero-floating-card-one">
            <Sparkles size={18} />
            <div>
              <strong>Consulta inicial</strong>
              <span>100% online</span>
            </div>
          </div>

          <div className="hero-floating-card hero-floating-card-two">
            <strong>Atendimento</strong>
            <span>Rápido, humano e orientado</span>
          </div>
        </div>
      </div>
    </section>
  );
}