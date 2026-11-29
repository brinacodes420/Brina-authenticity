import { useId, useState } from "react";
import type { FormEvent } from "react";
import { IconArrow, IconCheck, IconSpinner } from "./Icons";

export type SubscribeHandler = (email: string) => Promise<void>;
type Status = "idle" | "submitting" | "success" | "error";
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

/**
 * INTEGRATION POINT: pass `onSubscribe` (POST to your API / email provider); throw to show an error.
 * Without it the form validates, then says signup isn’t connected, so nothing is faked.
 */
export default function BrinaNewsletter({ onSubscribe }: { onSubscribe?: SubscribeHandler }) {
  const id = useId();
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<Status>("idle");
  const [message, setMessage] = useState("");

  const submit = async (e: FormEvent) => {
    e.preventDefault();
    const value = email.trim();
    if (!EMAIL_RE.test(value)) { setStatus("error"); setMessage("Enter a valid email, like name@example.com."); return; }
    if (!onSubscribe) { setStatus("error"); setMessage("Signup isn’t connected yet. Pass an onSubscribe handler to BrinaFooter."); return; }
    setStatus("submitting"); setMessage("");
    try { await onSubscribe(value); setStatus("success"); setMessage("You’re on the list. Watch for Friday."); setEmail(""); }
    catch { setStatus("error"); setMessage("Couldn’t subscribe you. Please try again."); }
  };

  return (
    <form className="nl" onSubmit={submit} noValidate>
      <label htmlFor={id} className="sr-only">Email address</label>
      <div className="nl-field" data-status={status}>
        <input id={id} type="email" inputMode="email" autoComplete="email" placeholder="you@email.com" value={email}
          disabled={status === "submitting"} aria-invalid={status === "error"} aria-describedby={`${id}-msg`}
          onChange={(e) => { setEmail(e.target.value); if (status !== "submitting") setStatus("idle"); }} />
        <button type="submit" className="nl-btn" disabled={status === "submitting"}>
          <span>{status === "submitting" ? "Sending" : "Subscribe"}</span>
          {status === "submitting" ? <IconSpinner size={15} className="spin" /> : status === "success" ? <IconCheck size={15} /> : <IconArrow size={15} />}
        </button>
      </div>
      <p id={`${id}-msg`} role="status" aria-live="polite" className="nl-msg" data-status={status}>{message}</p>
    </form>
  );
}
