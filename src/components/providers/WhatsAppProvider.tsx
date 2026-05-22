"use client";

import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";

type WhatsContextValue = {
  loading: boolean;
  phone: string;
  error: string | null;
  refresh: () => Promise<void>;
  open: (message: string) => void;
};

const WhatsAppContext = createContext<WhatsContextValue | null>(null);

const API_BASE =
  process.env.NEXT_PUBLIC_ZAP_API_BASE ||
  "https://troca-numeros-api-production.up.railway.app";

function getDomain() {
  if (typeof window === "undefined") return "";
  return window.location.hostname.replace(/^www\./, "");
}

function onlyDigits(value: string) {
  return String(value || "").replace(/\D/g, "");
}

function buildWaUrl(phoneDigits: string, message: string) {
  const phone = onlyDigits(phoneDigits);
  const text = encodeURIComponent(message);
  return `https://wa.me/${phone}?text=${text}`;
}

async function fetchPhoneByDomain(domain: string, signal?: AbortSignal) {
  const response = await fetch(
    `${API_BASE}/zap?domain=${encodeURIComponent(domain)}`,
    {
      method: "GET",
      cache: "no-store",
      signal,
    }
  );

  if (!response.ok) throw new Error(`HTTP ${response.status}`);

  const data = await response.json();
  const phone = onlyDigits(data?.phone || data?.numero || "");

  if (!phone) throw new Error("Número não retornado");

  return phone;
}

export function WhatsAppProvider({ children }: { children: React.ReactNode }) {
  const [loading, setLoading] = useState(true);
  const [phone, setPhone] = useState("");
  const [error, setError] = useState<string | null>(null);

  const domain = useMemo(() => getDomain(), []);

  const refresh = useCallback(async () => {
    setLoading(true);

    try {
      if (!domain) throw new Error("Domínio inválido");

      const controller = new AbortController();
      const resolvedPhone = await fetchPhoneByDomain(domain, controller.signal);

      setPhone(resolvedPhone);
      setError(null);
    } catch {
      setPhone("");
      setError("WhatsApp indisponível no momento.");
    } finally {
      setLoading(false);
    }
  }, [domain]);

  useEffect(() => {
    let cancelled = false;
    const controller = new AbortController();

    async function load() {
      try {
        if (!domain) throw new Error("Domínio inválido");

        const resolvedPhone = await fetchPhoneByDomain(
          domain,
          controller.signal
        );

        if (!cancelled) {
          setPhone(resolvedPhone);
          setError(null);
          setLoading(false);
        }
      } catch {
        if (!cancelled) {
          setPhone("");
          setError("WhatsApp indisponível no momento.");
          setLoading(false);
        }
      }
    }

    load();

    return () => {
      cancelled = true;
      controller.abort();
    };
  }, [domain]);

  const open = useCallback(
    (message: string) => {
      if (loading) return;

      if (!phone) {
        alert(error || "WhatsApp indisponível no momento.");
        return;
      }

      window.open(buildWaUrl(phone, message), "_blank", "noopener,noreferrer");
    },
    [loading, phone, error]
  );

  return (
    <WhatsAppContext.Provider value={{ loading, phone, error, refresh, open }}>
      {children}
    </WhatsAppContext.Provider>
  );
}

export function useWhatsApp() {
  const context = useContext(WhatsAppContext);

  if (!context) {
    throw new Error("useWhatsApp must be used within WhatsAppProvider");
  }

  return context;
}