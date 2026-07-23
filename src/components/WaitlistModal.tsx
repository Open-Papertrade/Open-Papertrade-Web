"use client";

import { forwardRef, useEffect, useRef, useState } from "react";
import { X, Check, Loader2, AlertTriangle, ArrowRight, Sparkles } from "lucide-react";

type Status = "idle" | "submitting" | "success" | "error";

const ROLES = ["Trader", "Developer", "Student", "Investor", "Researcher", "Other"];

export default function WaitlistModal() {
  const [isOpen, setIsOpen] = useState(false);
  const [status, setStatus] = useState<Status>("idle");
  const [errorMsg, setErrorMsg] = useState<string>("");
  const [form, setForm] = useState({
    full_name: "",
    email: "",
    role: "",
    reason: "",
  });
  const firstFieldRef = useRef<HTMLInputElement>(null);

  // Open on `#join-waitlist` in the URL, close otherwise.
  useEffect(() => {
    const sync = () => setIsOpen(window.location.hash === "#join-waitlist");
    sync();
    window.addEventListener("hashchange", sync);
    return () => window.removeEventListener("hashchange", sync);
  }, []);

  // Close on Escape.
  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [isOpen]);

  // Autofocus first field when opened.
  useEffect(() => {
    if (isOpen && status !== "success") {
      const t = setTimeout(() => firstFieldRef.current?.focus(), 60);
      return () => clearTimeout(t);
    }
  }, [isOpen, status]);

  // Lock body scroll while open.
  useEffect(() => {
    if (isOpen) {
      const prev = document.body.style.overflow;
      document.body.style.overflow = "hidden";
      return () => {
        document.body.style.overflow = prev;
      };
    }
  }, [isOpen]);

  const close = () => {
    history.replaceState(null, "", window.location.pathname + window.location.search);
    setIsOpen(false);
    // Reset after closing animation would run.
    setTimeout(() => {
      if (status === "success") {
        setStatus("idle");
        setForm({ full_name: "", email: "", role: "", reason: "" });
      }
    }, 200);
  };

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (status === "submitting") return;
    setStatus("submitting");
    setErrorMsg("");
    try {
      const res = await fetch("/api/waitlist", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        throw new Error(data.error || "Something went wrong. Please try again.");
      }
      setStatus("success");
    } catch (err) {
      setStatus("error");
      setErrorMsg(err instanceof Error ? err.message : "Unknown error");
    }
  };

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center p-4"
      aria-modal="true"
      role="dialog"
      aria-labelledby="waitlist-title"
    >
      {/* Backdrop */}
      <button
        aria-label="Close waitlist"
        onClick={close}
        className="absolute inset-0 bg-black/70 backdrop-blur-sm animate-fade-in"
      />

      {/* Card */}
      <div className="relative w-full max-w-md rounded-2xl border border-[var(--border-primary)] bg-[var(--bg-card)] shadow-[0_30px_100px_-20px_rgba(0,0,0,0.9)] overflow-hidden">
        {/* Glow */}
        <div
          className="absolute -top-32 left-1/2 -translate-x-1/2 w-64 h-64 rounded-full pointer-events-none"
          style={{
            background: "radial-gradient(circle, rgba(255,92,0,0.35) 0%, transparent 60%)",
          }}
          aria-hidden
        />

        <button
          onClick={close}
          aria-label="Close"
          className="absolute top-4 right-4 z-10 w-8 h-8 rounded-lg text-[var(--text-muted)] hover:text-[var(--text-primary)] hover:bg-[var(--bg-hover)] flex items-center justify-center transition-colors"
        >
          <X size={16} />
        </button>

        {status === "success" ? (
          <div className="relative p-8 text-center">
            <div className="mx-auto w-14 h-14 rounded-full bg-gradient-to-br from-[var(--accent-primary)] to-[var(--accent-secondary)] flex items-center justify-center shadow-lg shadow-[var(--accent-primary)]/30">
              <Check size={24} className="text-white" strokeWidth={3} />
            </div>
            <h2 className="mt-5 font-serif text-2xl text-[var(--text-primary)]">
              You&apos;re on the list.
            </h2>
            <p className="mt-3 text-[14px] text-[var(--text-secondary)] leading-relaxed">
              Thanks{form.full_name ? `, ${form.full_name.split(" ")[0]}` : ""}. We&apos;ll email
              you at{" "}
              <span className="text-[var(--text-primary)] font-mono text-[13px]">
                {form.email}
              </span>{" "}
              the moment we&apos;re ready.
            </p>
            <button
              onClick={close}
              className="mt-6 btn-secondary px-5 py-2.5 rounded-xl text-[13px]"
            >
              Close
            </button>
          </div>
        ) : (
          <form onSubmit={submit} className="relative p-7">
            <div className="inline-flex items-center gap-2 px-2.5 py-1 rounded-full border border-[var(--accent-primary)]/30 bg-[var(--accent-primary)]/10 text-[10px] font-mono uppercase tracking-wider text-[var(--accent-primary)] mb-4">
              <Sparkles size={10} />
              Early access
            </div>

            <h2
              id="waitlist-title"
              className="font-serif text-3xl tracking-[-0.02em] text-[var(--text-primary)]"
            >
              Join the waitlist.
            </h2>
            <p className="mt-2 text-[13px] text-[var(--text-secondary)] leading-relaxed">
              We&apos;ll email you as soon as it&apos;s ready. No spam. One email, one launch.
            </p>

            <div className="mt-6 space-y-3">
              <Field
                ref={firstFieldRef}
                label="Full name"
                value={form.full_name}
                onChange={(v) => setForm({ ...form, full_name: v })}
                placeholder="Jane Doe"
                required
                autoComplete="name"
              />
              <Field
                label="Email"
                type="email"
                value={form.email}
                onChange={(v) => setForm({ ...form, email: v })}
                placeholder="you@example.com"
                required
                autoComplete="email"
              />

              <div>
                <label className="block text-[11px] font-mono uppercase tracking-wider text-[var(--text-muted)] mb-1.5">
                  You are a…
                </label>
                <select
                  value={form.role}
                  onChange={(e) => setForm({ ...form, role: e.target.value })}
                  className="w-full bg-[var(--bg-card-inner)] border border-[var(--border-muted)] rounded-lg px-3 py-2.5 text-[13px] text-[var(--text-primary)] focus:outline-none focus:border-[var(--accent-primary)] transition-colors"
                >
                  <option value="">Pick one (optional)</option>
                  {ROLES.map((r) => (
                    <option key={r} value={r}>
                      {r}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-[11px] font-mono uppercase tracking-wider text-[var(--text-muted)] mb-1.5">
                  What are you most excited about? <span className="opacity-60">(optional)</span>
                </label>
                <textarea
                  value={form.reason}
                  onChange={(e) => setForm({ ...form, reason: e.target.value })}
                  rows={2}
                  maxLength={280}
                  placeholder="Paper trading, filings AI, backtesting…"
                  className="w-full bg-[var(--bg-card-inner)] border border-[var(--border-muted)] rounded-lg px-3 py-2.5 text-[13px] text-[var(--text-primary)] focus:outline-none focus:border-[var(--accent-primary)] transition-colors resize-none"
                />
              </div>
            </div>

            {status === "error" && (
              <div className="mt-4 flex items-start gap-2 text-[12px] text-[var(--accent-red)] bg-[var(--accent-red)]/10 border border-[var(--accent-red)]/30 rounded-lg px-3 py-2">
                <AlertTriangle size={14} className="shrink-0 mt-0.5" />
                <div>{errorMsg}</div>
              </div>
            )}

            <button
              type="submit"
              disabled={status === "submitting"}
              className="mt-5 btn-primary w-full flex items-center justify-center gap-2 px-5 py-3 rounded-xl text-[14px] disabled:opacity-60 disabled:cursor-not-allowed"
            >
              {status === "submitting" ? (
                <Loader2 size={16} className="animate-spin" />
              ) : (
                <>
                  Save my spot
                  <ArrowRight size={16} />
                </>
              )}
            </button>

            <p className="mt-3 text-center text-[11px] text-[var(--text-dim)]">
              By joining, you agree to receive one launch email from us.
            </p>
          </form>
        )}
      </div>

      <style jsx>{`
        @keyframes fade-in {
          from {
            opacity: 0;
          }
          to {
            opacity: 1;
          }
        }
        .animate-fade-in {
          animation: fade-in 200ms ease-out;
        }
      `}</style>
    </div>
  );
}

interface FieldProps {
  label: string;
  value: string;
  onChange: (v: string) => void;
  type?: string;
  placeholder?: string;
  required?: boolean;
  autoComplete?: string;
}

const Field = forwardRef<HTMLInputElement, FieldProps>(function Field(props, ref) {
  return (
    <div>
      <label className="block text-[11px] font-mono uppercase tracking-wider text-[var(--text-muted)] mb-1.5">
        {props.label}
        {props.required && <span className="text-[var(--accent-primary)] ml-0.5">*</span>}
      </label>
      <input
        ref={ref}
        type={props.type ?? "text"}
        value={props.value}
        onChange={(e) => props.onChange(e.target.value)}
        placeholder={props.placeholder}
        required={props.required}
        autoComplete={props.autoComplete}
        className="w-full bg-[var(--bg-card-inner)] border border-[var(--border-muted)] rounded-lg px-3 py-2.5 text-[13px] text-[var(--text-primary)] placeholder:text-[var(--text-dim)] focus:outline-none focus:border-[var(--accent-primary)] transition-colors"
      />
    </div>
  );
});
