"use client";

import { AlignLeft, Lock, type LucideIcon, Mail, MessageSquare, User } from "lucide-react";
import { type FormEvent, type ReactNode, type RefObject, useId, useRef, useState } from "react";
import { CONTACT_LIMITS, type ContactError } from "@/features/contact/contact-rules";
import { useTurnstile } from "@/features/contact/turnstile";
import { Brand } from "@/shared/components/brand";
import { type PerkHandle, PerkMark } from "@/shared/components/perk-mark";
import { cn } from "@/shared/lib/cn";
import { Alert } from "@/shared/ui/alert";
import { Button } from "@/shared/ui/button";
import { Input, Label, Textarea } from "@/shared/ui/input";

type Labels = {
  name: string;
  email: string;
  emailPlaceholder: string;
  subject: string;
  message: string;
  messagePlaceholder: string;
  submit: string;
  prompt: string;
  sent: string;
  errors: Record<ContactError | "captchaPending" | "captchaLoad", string>;
};

type Outcome = { tone: "sent" | "danger"; text: string } | null;

/** A row of the prompt: the glyph in its cell, then whatever fills the rest. */
const ROW = "grid grid-cols-[26px_minmax(0,1fr)] gap-x-3";
const GLYPH = "size-5 justify-self-center text-ink";

/** One field as Plymouth sets the passphrase: its glyph, the pill, and the label under it. */
function Field({
  icon: Icon,
  label,
  tall = false,
  children,
}: {
  icon: LucideIcon;
  label: string;
  tall?: boolean;
  children: (id: string) => ReactNode;
}) {
  const id = useId();
  return (
    <div className={cn(ROW, tall ? "items-start" : "items-center")}>
      <Icon aria-hidden strokeWidth={1.5} className={cn(GLYPH, tall && "mt-[11px]")} />
      {children(id)}
      <Label htmlFor={id} className="col-start-2 pt-1.5 pl-[18px]">
        {label}
      </Label>
    </div>
  );
}

/**
 * The passphrase prompt of the boot splash, as a contact form: the Perk mark and the wordmark over
 * the fields. The ears perk at each key, dip at a deletion, and lie back when the form can't be
 * sent. It sends through /api/contact; without a Turnstile site key at build time it can't, so it
 * says where to write instead.
 */
export function ContactForm({
  language,
  turnstileLanguage,
  siteKey,
  labels,
}: {
  language: string;
  turnstileLanguage: string;
  siteKey: string | null;
  labels: Labels;
}) {
  const mark = useRef<PerkHandle>(null);
  return (
    <div className="mx-auto flex w-full max-w-[460px] flex-col items-center">
      <PerkMark ref={mark} rest={2.4} className="w-[min(100%,320px)]" />
      <Brand className="mt-2 text-30" />
      <div className="mt-8 w-full">
        {siteKey ? (
          <Form
            language={language}
            turnstileLanguage={turnstileLanguage}
            siteKey={siteKey}
            labels={labels}
            mark={mark}
          />
        ) : (
          <Alert tone="warning">{labels.errors.unavailable}</Alert>
        )}
      </div>
    </div>
  );
}

function Form({
  language,
  turnstileLanguage,
  siteKey,
  labels,
  mark,
}: {
  language: string;
  turnstileLanguage: string;
  siteKey: string;
  labels: Labels;
  mark: RefObject<PerkHandle | null>;
}) {
  const turnstile = useTurnstile(siteKey, turnstileLanguage);
  const [pending, setPending] = useState(false);
  const [outcome, setOutcome] = useState<Outcome>(null);
  // The browser fires "invalid" once per empty field; the ears lie back once per attempt.
  const refused = useRef(false);

  function fail(text: string) {
    setOutcome({ tone: "danger", text });
    mark.current?.fail();
  }

  async function send(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    setPending(true);
    setOutcome(null);
    try {
      const token = await turnstile.token();
      if (!token) {
        fail(labels.errors.captchaPending);
        return;
      }
      const fields = Object.fromEntries(new FormData(form));
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...fields, token, language }),
      });
      if (response.ok) {
        form.reset();
        setOutcome({ tone: "sent", text: labels.sent });
        mark.current?.perk(0.9);
        return;
      }
      const body = (await response.json().catch(() => null)) as { error?: ContactError } | null;
      const code = body?.error;
      fail(code && code in labels.errors ? labels.errors[code] : labels.errors.unexpected);
    } catch {
      fail(labels.errors.unexpected);
    } finally {
      turnstile.reset();
      setPending(false);
    }
  }

  return (
    <form
      onSubmit={(event) => void send(event)}
      onInput={(event) => {
        const kind = (event.nativeEvent as InputEvent).inputType ?? "";
        if (kind.startsWith("delete")) mark.current?.dip();
        else mark.current?.perk();
      }}
      onInvalidCapture={() => {
        if (refused.current) return;
        refused.current = true;
        mark.current?.fail();
        requestAnimationFrame(() => {
          refused.current = false;
        });
      }}
      className="flex flex-col gap-3.5"
    >
      <Field icon={User} label={labels.name}>
        {(id) => (
          <Input id={id} name="name" autoComplete="name" required maxLength={CONTACT_LIMITS.name} />
        )}
      </Field>
      <Field icon={Mail} label={labels.email}>
        {(id) => (
          <Input
            id={id}
            name="email"
            type="email"
            autoComplete="email"
            placeholder={labels.emailPlaceholder}
            required
            maxLength={CONTACT_LIMITS.email}
          />
        )}
      </Field>
      <Field icon={AlignLeft} label={labels.subject}>
        {(id) => <Input id={id} name="subject" required maxLength={CONTACT_LIMITS.subject} />}
      </Field>
      <Field icon={MessageSquare} label={labels.message} tall>
        {(id) => (
          <Textarea
            id={id}
            name="message"
            placeholder={labels.messagePlaceholder}
            required
            maxLength={CONTACT_LIMITS.message}
          />
        )}
      </Field>
      <div className={ROW}>
        <span />
        <div className="min-w-0">
          {turnstile.widget}
          {turnstile.failed && (
            <p className="m-0 mt-1 text-13 text-bad">{labels.errors.captchaLoad}</p>
          )}
        </div>
      </div>
      <div className={cn(ROW, "items-center")}>
        <Lock aria-hidden strokeWidth={1.5} className={GLYPH} />
        <Button type="submit" variant="primary" size="lg" pending={pending} className="w-full">
          {labels.submit}
        </Button>
      </div>
      <p className="m-0 text-center text-13 text-muted">{labels.prompt}</p>
      {outcome && (
        <p
          role={outcome.tone === "danger" ? "alert" : "status"}
          className={cn(
            "m-0 text-center text-14 leading-[1.5] text-pretty",
            outcome.tone === "danger" ? "text-bad" : "text-ink",
          )}
        >
          {outcome.text}
        </p>
      )}
    </form>
  );
}
