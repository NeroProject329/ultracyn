"use client";

import Link from "next/link";
import { Menu, X } from "lucide-react";
import { useEffect, useMemo, useState } from "react";
import { useWhatsApp } from "@/components/providers/WhatsAppProvider";

const NAV = [
  { label: "Início", href: "#inicio" },
  { label: "Análise", href: "#analise" },
  { label: "Serviços", href: "#servicos" },
  { label: "Método", href: "#metodo" },
  { label: "Contato", href: "#contato" },
] as const;

function scrollToHash(hash: string) {
  const id = hash.replace("#", "");
  const element = document.getElementById(id);

  if (!element) return;

  const headerH = 78;
  const y = element.getBoundingClientRect().top + window.scrollY - headerH;

  window.scrollTo({ top: Math.max(0, y), behavior: "smooth" });
  history.pushState(null, "", hash);
}

export default function Header() {
  const [openMenu, setOpenMenu] = useState(false);
  const [active, setActive] = useState("#inicio");

  const { loading, open } = useWhatsApp();

  const message = useMemo(
    () =>
      "Olá! Vim pelo site da UltraCyn e quero entender minhas opções financeiras.",
    []
  );

  useEffect(() => {
    document.body.style.overflow = openMenu ? "hidden" : "";

    return () => {
      document.body.style.overflow = "";
    };
  }, [openMenu]);

  useEffect(() => {
    const onScroll = () => {
      const marker = window.scrollY + 150;
      let current = "#inicio";

      for (const item of NAV) {
        const element = document.getElementById(item.href.replace("#", ""));
        if (!element) continue;

        if (element.offsetTop <= marker) {
          current = item.href;
        }
      }

      setActive(current);
    };

    onScroll();

    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);

    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  function goTo(hash: string) {
    setActive(hash);
    setOpenMenu(false);
    scrollToHash(hash);
  }

  return (
    <header className="site-header">
      <div className="container header-inner">
        <Link
          href="#inicio"
          className="brand"
          onClick={(event) => {
            event.preventDefault();
            goTo("#inicio");
          }}
        >
          <span className="brand-mark">U</span>

          <span className="brand-text">
            <strong>UltraCyn</strong>
            <small>Inteligência Financeira</small>
          </span>
        </Link>

        <nav className="desktop-nav">
          {NAV.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={active === item.href ? "active" : ""}
              onClick={(event) => {
                event.preventDefault();
                goTo(item.href);
              }}
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="header-actions">
          <button
            type="button"
            className="header-cta"
            disabled={loading}
            onClick={() => open(message)}
          >
            Solicitar análise
          </button>

          <button
            type="button"
            className="menu-button"
            aria-label={openMenu ? "Fechar menu" : "Abrir menu"}
            onClick={() => setOpenMenu((value) => !value)}
          >
            {openMenu ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>

      <div className={`mobile-menu ${openMenu ? "is-open" : ""}`}>
        <div className="mobile-panel">
          {NAV.map((item) => (
            <button
              key={item.href}
              type="button"
              className={active === item.href ? "active" : ""}
              onClick={() => goTo(item.href)}
            >
              {item.label}
            </button>
          ))}

          <button
            type="button"
            className="mobile-cta"
            disabled={loading}
            onClick={() => open(message)}
          >
            Solicitar análise
          </button>
        </div>
      </div>
    </header>
  );
}