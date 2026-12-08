"use client";

import { useState, type FormEvent } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { buttonClass } from "@/components/ui/ButtonLink";
import { contacts, formCopy, inquiryTopics } from "@/data/contacts";

const fieldClass =
  "mt-2 w-full border border-graphite/15 bg-white px-4 py-3 text-sm text-graphite outline-none transition-colors focus:border-oak";

export function InquiryForm() {
  const params = useSearchParams();
  const requested = params.get("topic") ?? "";
  const initialTopic = inquiryTopics.some((topic) => topic.id === requested) ? requested : "";
  const [status, setStatus] = useState<"idle" | "ready">("idle");

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const name = String(data.get("name") ?? "").trim();
    const phone = String(data.get("phone") ?? "").trim();
    const topicId = String(data.get("topic") ?? "");
    const message = String(data.get("message") ?? "").trim();
    const topicLabel = inquiryTopics.find((topic) => topic.id === topicId)?.label ?? topicId;

    const body = [
      `Имя: ${name}`,
      `Телефон: ${phone}`,
      `Услуга: ${topicLabel}`,
      "",
      message || "Сообщение не указано.",
    ].join("\n");

    const mailto = `mailto:${contacts.email}?subject=${encodeURIComponent(`Запись: ${topicLabel}`)}&body=${encodeURIComponent(body)}`;
    setStatus("ready");
    window.location.href = mailto;
  }

  return (
    <form className="border border-graphite/10 bg-sand p-5 sm:p-8" onSubmit={onSubmit} noValidate={false}>
      <div className="grid gap-5">
        <label className="block text-sm text-graphite">
          {formCopy.name}
          <input className={fieldClass} name="name" autoComplete="name" required />
        </label>
        <label className="block text-sm text-graphite">
          {formCopy.phone}
          <input className={fieldClass} name="phone" type="tel" autoComplete="tel" required />
        </label>
        <label className="block text-sm text-graphite">
          {formCopy.topic}
          <select key={initialTopic} className={fieldClass} name="topic" defaultValue={initialTopic} required>
            <option value="" disabled>
              Выберите услугу
            </option>
            {inquiryTopics.map((topic) => (
              <option key={topic.id} value={topic.id}>
                {topic.label}
              </option>
            ))}
          </select>
        </label>
        <label className="block text-sm text-graphite">
          {formCopy.message}
          <textarea className={`${fieldClass} min-h-32 resize-y`} name="message" />
        </label>
        <label className="flex items-start gap-3 text-sm leading-6 text-graphite">
          <input className="mt-1 h-4 w-4 accent-espresso" type="checkbox" name="consent" required />
          <span>
            {formCopy.consent}{" "}
            <Link className="underline decoration-oak/60 underline-offset-4 hover:text-oak" href="/consent">
              {formCopy.consentLink}
            </Link>
          </span>
        </label>
      </div>
      <button className={buttonClass("primary", "mt-8 w-full sm:w-auto")} type="submit">
        {formCopy.submit}
      </button>
      <p className="mt-4 text-xs leading-5 text-taupe">{formCopy.helper}</p>
      {status === "ready" ? (
        <p role="status" className="mt-4 border border-oak/40 bg-ivory px-4 py-3 text-sm leading-6 text-espresso">
          {formCopy.mailtoOpened}
        </p>
      ) : null}
    </form>
  );
}
