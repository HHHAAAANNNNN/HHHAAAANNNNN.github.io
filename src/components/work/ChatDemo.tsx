"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import { ArrowUpRight } from "iconoir-react";

type Message = { id: number; from: "you" | "bot"; text: string };
type Entry = { id: number; kind: "Expense" | "Income"; amount: number; note: string };

type ChatDemoProps = {
  apiUrl: string;
  sheetUrl?: string;
};

const GUIDE = [
  "Welcome! Quick guide:",
  "• out 25000 lunch — record an expense",
  "• in 5000000 salary — record income",
  "• /help — show this guide",
].join("\n");

const rupiah = (value: number) => `Rp${value.toLocaleString("en-US")}`;

/**
 * A WhatsApp-style chatroom that mimics the bot's replies locally and also
 * forwards each recorded message to the demo API, so the real bot never hits
 * WhatsApp API limits.
 */
export default function ChatDemo({ apiUrl, sheetUrl }: ChatDemoProps) {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: 0,
      from: "bot",
      text: "Demo chat. Send /register to whitelist this demo number.",
    },
  ]);
  const [entries, setEntries] = useState<Entry[]>([]);
  const [registered, setRegistered] = useState(false);
  const [draft, setDraft] = useState("");
  const idRef = useRef(1);
  const logRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = logRef.current;
    if (el) el.scrollTop = el.scrollHeight;
  }, [messages]);

  function forward(message: string) {
    // Fire-and-forget: the demo API forwards to the demo Google Sheet.
    void fetch(apiUrl, {
      method: "POST",
      mode: "no-cors",
      headers: { "Content-Type": "text/plain" },
      body: JSON.stringify({ sender: "demo", name: "Demo", message }),
    }).catch(() => {});
  }

  function reply(text: string) {
    const id = idRef.current++;
    window.setTimeout(
      () => setMessages((prev) => [...prev, { id, from: "bot", text }]),
      450,
    );
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const text = draft.trim();
    if (!text) return;
    setDraft("");
    setMessages((prev) => [...prev, { id: idRef.current++, from: "you", text }]);

    const lower = text.toLowerCase();

    if (lower === "/register") {
      setRegistered(true);
      reply(`Your number is whitelisted.\n\n${GUIDE}`);
      return;
    }
    if (!registered) {
      reply("This number is not registered yet. Send /register first.");
      return;
    }
    if (lower === "/help") {
      reply(GUIDE);
      return;
    }

    const match = text.match(/^(out|in)\s+(\d+)\s*(.*)$/i);
    if (!match) {
      reply("I did not understand that. Send /help to see the keywords.");
      return;
    }

    const kind = match[1].toLowerCase() === "out" ? "Expense" : "Income";
    const amount = Number(match[2]);
    const note = match[3] || "-";
    setEntries((prev) => [...prev, { id: idRef.current++, kind, amount, note }]);
    forward(text);
    reply(
      `Recorded: ${kind} ${rupiah(amount)} (${note}).\nSent to your Google Sheet.`,
    );
  }

  return (
    <div className="container-page">
      <div className="mx-auto grid max-w-[1100px] gap-5 lg:grid-cols-2">
        <div className="flex h-[480px] flex-col overflow-hidden border border-line bg-surface">
          <div className="flex items-center gap-3 border-b border-line bg-[#111] px-4 py-3">
            <span
              aria-hidden="true"
              className="flex h-9 w-9 items-center justify-center rounded-full bg-[#22C55E] text-[13px] font-bold text-black"
            >
              $
            </span>
            <div>
              <p className="text-[14px] font-semibold text-white">
                Financial Tracker Bot
              </p>
              <p className="text-[11px] text-dim">demo chat / mimics WhatsApp</p>
            </div>
          </div>

          <div
            ref={logRef}
            className="flex flex-1 flex-col gap-2 overflow-y-auto bg-[#0b0b0b] p-4"
            aria-live="polite"
          >
            {messages.map((m) => (
              <p
                key={m.id}
                className={
                  m.from === "you"
                    ? "max-w-[82%] self-end rounded-[10px] rounded-tr-none bg-[#0f5132] px-3 py-2 text-[14px] leading-snug whitespace-pre-line text-white"
                    : "max-w-[82%] self-start rounded-[10px] rounded-tl-none bg-[#1f1f1f] px-3 py-2 text-[14px] leading-snug whitespace-pre-line text-white"
                }
              >
                {m.text}
              </p>
            ))}
          </div>

          <form
            onSubmit={handleSubmit}
            className="flex items-center gap-2 border-t border-line bg-[#111] p-3"
          >
            <label htmlFor="chat-demo-input" className="sr-only">
              Message
            </label>
            <input
              id="chat-demo-input"
              value={draft}
              onChange={(e) => setDraft(e.target.value)}
              autoComplete="off"
              placeholder="Type a message, e.g. /register"
              className="min-w-0 flex-1 rounded-full border border-line bg-surface px-4 py-2.5 text-[14px] text-white placeholder:text-dim focus:border-white focus:outline-none"
            />
            <button type="submit" className="btn-pill btn-pill--compact">
              Send
            </button>
          </form>
        </div>

        <div className="flex h-[480px] flex-col overflow-hidden border border-line bg-surface">
          <div className="flex items-center justify-between border-b border-line px-4 py-3">
            <p className="micro">Demo Google Sheet</p>
            {sheetUrl ? (
              <a
                href={sheetUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="link-arrow text-[12px]"
              >
                Open
                <ArrowUpRight width={14} height={14} aria-hidden="true" />
              </a>
            ) : null}
          </div>
          {sheetUrl ? (
            <iframe
              title="Demo Google Sheet"
              src={sheetUrl}
              className="h-full w-full flex-1 bg-white"
              loading="lazy"
            />
          ) : (
            <div className="flex-1 overflow-auto p-4">
              <table className="w-full text-left text-[13px] text-white">
                <thead className="micro">
                  <tr>
                    <th className="pb-2 font-medium">Type</th>
                    <th className="pb-2 font-medium">Amount</th>
                    <th className="pb-2 font-medium">Note</th>
                  </tr>
                </thead>
                <tbody>
                  {entries.map((e) => (
                    <tr key={e.id} className="border-t border-line">
                      <td className="py-2">{e.kind}</td>
                      <td className="py-2 tabular-nums">{rupiah(e.amount)}</td>
                      <td className="py-2">{e.note}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
              {entries.length === 0 ? (
                <p className="mt-4 text-[13px] text-dim">
                  Records sent from the chat show up here.
                </p>
              ) : null}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
