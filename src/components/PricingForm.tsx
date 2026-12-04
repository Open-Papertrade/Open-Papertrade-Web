"use client";

import Link from "next/link";
import { forwardRef, useEffect, useId, useRef, useState, type HTMLAttributes } from "react";
import { AlertTriangle, Check, ChevronDown, Loader2 } from "lucide-react";
import { PLANS, SUPPORT, findPlan, formatINR, planRows, type PlanId } from "@/lib/plans";

type Status = "idle" | "submitting" | "success" | "error";
type FieldName = "plan" | "full_name" | "email" | "phone" | "role" | "reason";

const ROLES = ["Trader", "Developer", "Student", "Investor", "Researcher", "Other"];

/**
 * The plan picker and the waitlist form in one: the plan cards are the radio
 * group, the summary beside them shows what the visitor would pay, and the
 * submit posts to /api/waitlist, which emails the owner through Resend.
 */
export default function PricingForm() {
  const [status, setStatus] = useState<Status>("idle");
  const [errorMsg, setErrorMsg] = useState("");
  const [errorField, setErrorField] = useState<FieldName | null>(null);
  const [planId, setPlanId] = useState<PlanId | "">("");
  const [support, setSupport] = useState(false);
  const [form, setForm] = useState({
    full_name: "",
    email: "",
    phone: "",
    role: "",
    reason: "",
    leave_empty: "",
  });
  const plansRef = useRef<HTMLFieldSetElement>(null);
  const nameRef = useRef<HTMLInputElement>(null);
  const emailRef = useRef<HTMLInputElement>(null);
  const phoneRef = useRef<HTMLInputElement>(null);
  const doneRef = useRef<HTMLHeadingElement>(null);

  const plan = findPlan(planId);
  const canAddSupport = Boolean(plan?.supportAddon);

  // A plan without the add-on clears it.
  useEffect(() => {
    if (!canAddSupport) setSupport(false);
  }, [canAddSupport]);

  // The field the server rejected takes focus, so the visitor lands on what to fix.
  useEffect(() => {
    if (status !== "error") return;
    if (errorField === "plan") plansRef.current?.querySelector("input")?.focus();
    if (errorField === "full_name") nameRef.current?.focus();
    if (errorField === "email") emailRef.current?.focus();
    if (errorField === "phone") phoneRef.current?.focus();
  }, [status, errorField]);

  // The confirmation replaces the form; focus moves to it.
  useEffect(() => {
    if (status === "success") doneRef.current?.focus();
  }, [status]);

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (status === "submitting") return;
    setStatus("submitting");
    setErrorMsg("");
    setErrorField(null);
    try {
      const res = await fetch("/api/waitlist", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...form, plan: planId, support }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        setErrorField(data.field ?? null);
        throw new Error(data.error || "Something went wrong. Please try again.");
      }
      setStatus("success");
    } catch (err) {
      setStatus("error");
      setErrorMsg(err instanceof Error ? err.message : "Unknown error");
    }
  };

  const errorFor = (field: FieldName) =>
    status === "error" && errorField === field ? errorMsg : undefined;

  if (status === "success" && plan) {
    return (
      <div className="signup-done">
        <Check size={28} strokeWidth={2.25} className="signup-done__check" aria-hidden="true" />
        <h2 ref={doneRef} tabIndex={-1} className="signup-done__title">
          You’re on the list.
        </h2>
        <p className="signup-done__text">
          Thanks{form.full_name ? `, ${form.full_name.split(" ")[0]}` : ""}. We’ll email you at{" "}
          <span className="signup-done__email">{form.email}</span> about your plan the moment
          we’re ready.
        </p>
        <dl className="summary__list">
          {planRows(plan, support).map(([label, value]) => (
            <div key={label}>
              <dt>{label}</dt>
              <dd>{value}</dd>
            </div>
          ))}
        </dl>
        <Link href="/" className="btn btn--quiet btn--sm">
          Back to the home page
        </Link>
      </div>
    );
  }

  return (
    <form onSubmit={submit} className="checkout" id="plans">
      <div className="checkout__main">
        <fieldset
          ref={plansRef}
          className="group"
          aria-describedby={errorFor("plan") ? "plan-error" : undefined}
        >
          <legend className="group__legend">Choose a plan</legend>

          {PLANS.map((p) => (
            <label key={p.id} className={`plan${planId === p.id ? " is-selected" : ""}`}>
              <input
                type="radio"
                name="plan"
                value={p.id}
                checked={planId === p.id}
                onChange={() => setPlanId(p.id)}
                required
              />
              <span className="plan__mark" aria-hidden="true" />
              <span className="plan__name">{p.name}</span>
              <span className="plan__price">
                <span className="plan__amount">{formatINR(p.priceINR)}</span>
                <span className="plan__period">{p.billing}</span>
              </span>
              <span className="plan__blurb">{p.blurb}</span>
              {p.trialDays ? <span className="plan__trial">{p.trialDays}-day free trial</span> : null}
            </label>
          ))}

          <label
            className={`addon${canAddSupport ? "" : " is-disabled"}${support ? " is-selected" : ""}`}
          >
            <input
              type="checkbox"
              name="support"
              checked={support}
              disabled={!canAddSupport}
              onChange={(e) => setSupport(e.target.checked)}
              aria-describedby="support-note"
            />
            <span className="addon__mark" aria-hidden="true">
              <Check size={14} strokeWidth={3} />
            </span>
            <span className="addon__name">{SUPPORT.name}</span>
            <span className="plan__price">
              <span className="addon__amount">+{formatINR(SUPPORT.priceINR)}</span>
              <span className="plan__period">{SUPPORT.billing}</span>
            </span>
            <span id="support-note" className="plan__blurb">
              {canAddSupport
                ? "Optional, billed every month on top of the license."
                : "Available with the self-hosted plan."}
            </span>
          </label>

          {errorFor("plan") && (
            <p id="plan-error" className="field__error" role="alert">
              <AlertTriangle size={14} aria-hidden="true" />
              {errorFor("plan")}
            </p>
          )}
        </fieldset>

        <fieldset className="group">
          <legend className="group__legend">Your details</legend>
          <div className="fields fields--two">
            <Field
              ref={nameRef}
              label="Full name"
              name="full_name"
              value={form.full_name}
              onChange={(v) => setForm({ ...form, full_name: v })}
              required
              autoComplete="name"
              error={errorFor("full_name")}
            />
            <Field
              ref={emailRef}
              label="Email"
              name="email"
              type="email"
              value={form.email}
              onChange={(v) => setForm({ ...form, email: v })}
              placeholder="you@example.com"
              required
              autoComplete="email"
              error={errorFor("email")}
            />
            <Field
              ref={phoneRef}
              label="Phone"
              optional
              name="phone"
              type="tel"
              inputMode="tel"
              value={form.phone}
              onChange={(v) => setForm({ ...form, phone: v })}
              placeholder="+91 98765 43210"
              autoComplete="tel"
              error={errorFor("phone")}
            />
            <div className="field">
              <label htmlFor="signup-role" className="field__label">
                You are a…
              </label>
              <div className="select">
                <select
                  id="signup-role"
                  name="role"
                  value={form.role}
                  onChange={(e) => setForm({ ...form, role: e.target.value })}
                  className="input"
                >
                  <option value="">Pick one (optional)</option>
                  {ROLES.map((r) => (
                    <option key={r} value={r}>
                      {r}
                    </option>
                  ))}
                </select>
                <ChevronDown size={16} aria-hidden="true" />
              </div>
            </div>
            <div className="field field--wide">
              <label htmlFor="signup-reason" className="field__label">
                What are you most excited about? <span className="field__opt">(optional)</span>
              </label>
              <textarea
                id="signup-reason"
                name="reason"
                value={form.reason}
                onChange={(e) => setForm({ ...form, reason: e.target.value })}
                rows={3}
                maxLength={280}
                placeholder="Paper trading, filings AI, backtesting…"
                className="input input--area"
                aria-invalid={errorFor("reason") ? true : undefined}
                aria-describedby={errorFor("reason") ? "signup-reason-error" : undefined}
              />
              {errorFor("reason") && (
                <p id="signup-reason-error" className="field__error" role="alert">
                  <AlertTriangle size={14} aria-hidden="true" />
                  {errorFor("reason")}
                </p>
              )}
            </div>
          </div>

          {/* Hidden from people; bots fill it and the server drops them. */}
          <div className="visually-hidden" aria-hidden="true">
            <label htmlFor="signup-leave-empty">Leave this field empty</label>
            <input
              id="signup-leave-empty"
              type="text"
              name="leave_empty"
              tabIndex={-1}
              autoComplete="off"
              value={form.leave_empty}
              onChange={(e) => setForm({ ...form, leave_empty: e.target.value })}
            />
          </div>
        </fieldset>
      </div>

      <aside className="checkout__side" aria-labelledby="summary-title">
        <div className="summary">
          <p id="summary-title" className="summary__title">
            Your plan
          </p>
          {plan ? (
            <dl className="summary__list" aria-live="polite">
              {planRows(plan, support).map(([label, value]) => (
                <div key={label}>
                  <dt>{label}</dt>
                  <dd>{value}</dd>
                </div>
              ))}
            </dl>
          ) : (
            <p className="summary__empty">Choose a plan to see what it costs.</p>
          )}

          {status === "error" && !errorField && (
            <div className="form-error" role="alert">
              <AlertTriangle size={16} aria-hidden="true" />
              <p>{errorMsg}</p>
            </div>
          )}

          <button
            type="submit"
            disabled={status === "submitting"}
            aria-busy={status === "submitting"}
            className="btn btn--primary btn--block"
          >
            {status === "submitting" ? (
              <>
                <Loader2 size={18} className="spin" aria-hidden="true" />
                Saving your spot…
              </>
            ) : (
              "Join the waitlist"
            )}
          </button>
          <div className="summary__fine">
            <p>Nothing is charged here. We’ll email you as soon as it’s ready.</p>
            <p>By joining, you agree to receive one launch email from us.</p>
          </div>
        </div>
      </aside>
    </form>
  );
}

interface FieldProps {
  label: string;
  name: string;
  value: string;
  onChange: (v: string) => void;
  type?: string;
  inputMode?: HTMLAttributes<HTMLInputElement>["inputMode"];
  placeholder?: string;
  required?: boolean;
  optional?: boolean;
  autoComplete?: string;
  error?: string;
}

const Field = forwardRef<HTMLInputElement, FieldProps>(function Field(props, ref) {
  const id = useId();
  const errorId = `${id}-error`;
  return (
    <div className="field">
      <label htmlFor={id} className="field__label">
        {props.label}
        {props.optional && <span className="field__opt"> (optional)</span>}
      </label>
      <input
        ref={ref}
        id={id}
        name={props.name}
        type={props.type ?? "text"}
        inputMode={props.inputMode}
        value={props.value}
        onChange={(e) => props.onChange(e.target.value)}
        placeholder={props.placeholder}
        required={props.required}
        aria-required={props.required}
        aria-invalid={props.error ? true : undefined}
        aria-describedby={props.error ? errorId : undefined}
        autoComplete={props.autoComplete}
        className="input"
      />
      {props.error && (
        <p id={errorId} className="field__error" role="alert">
          <AlertTriangle size={14} aria-hidden="true" />
          {props.error}
        </p>
      )}
    </div>
  );
});
