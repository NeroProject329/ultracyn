"use client";

import { useEffect, useState } from "react";

const KEY = "ultracyn_cookie_ok";

export default function CookieBanner() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    setVisible(localStorage.getItem(KEY) !== "true");
  }, []);

  if (!visible) return null;

  return (
    <div className="cookie-banner">
      <p>
        Utilizamos cookies para melhorar sua experiência, analisar navegação e
        otimizar nossos canais de atendimento.
      </p>

      <button
        type="button"
        onClick={() => {
          localStorage.setItem(KEY, "true");
          setVisible(false);
        }}
      >
        Entendi
      </button>
    </div>
  );
}