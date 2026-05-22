"use client";

import Link from "next/link";
import { Mail, MapPin, Phone } from "lucide-react";

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="container footer-grid">
        <div>
          <Link href="/#inicio" className="footer-brand">
            <span>U</span>
            <strong>UltraCyn</strong>
          </Link>

          <p>
            Inteligência financeira, atendimento online e orientação consultiva
            para quem busca mais clareza antes de tomar decisões importantes.
          </p>
        </div>

        <div>
          <h4>Navegação</h4>

          <ul>
            <li>
              <Link href="/#inicio">Início</Link>
            </li>
            <li>
              <Link href="/#analise">Análise</Link>
            </li>
            <li>
              <Link href="/#servicos">Serviços</Link>
            </li>
            <li>
              <Link href="/#metodo">Método</Link>
            </li>
            <li>
              <Link href="/#contato">Contato</Link>
            </li>
          </ul>
        </div>

        <div>
          <h4>Transparência</h4>

          <ul>
            <li>
              <Link href="/privacidade">Política de Privacidade</Link>
            </li>
            <li>
              <Link href="/termos">Termos de Uso</Link>
            </li>
          </ul>
        </div>

        <div>
          <h4>Contato</h4>

          <ul>
            <li>
              <Phone size={16} />
              Atendimento via WhatsApp
            </li>
            <li>
              <Mail size={16} />
              contato@ultracyn.com.br
            </li>
            <li>
              <MapPin size={16} />
              Atendimento online para todo o Brasil
            </li>
          </ul>
        </div>
      </div>

      <div className="footer-bottom">
        <div className="container">
          <p>© {year} UltraCyn. Todos os direitos reservados.</p>
        </div>
      </div>
    </footer>
  );
}