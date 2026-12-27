"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import {
  initialSpendlyState,
  runSpendlyCommand,
  rupiah,
  spendlyCommands,
} from "@/lib/spendlyDemo";

type Message = { id: number; from: "you" | "bot"; text: string };

export default function ChatDemo() {
  const [messages, setMessages] = useState<Message[]>([]);
  const [state, setState] = useState(initialSpendlyState);
  const [draft, setDraft] = useState("");
  const logRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = logRef.current;
    if (el) el.scrollTop = el.scrollHeight;
  }, [messages]);

  function send(command: string) {
    const text = command.trim();
    if (!text) return;
    setDraft("");
    const result = runSpendlyCommand(state, text);
    setState(result.state);
    setMessages((prev) => [
      ...prev,
      { id: prev.length, from: "you", text },
      ...(result.reply
        ? [{ id: prev.length + 1, from: "bot" as const, text: result.reply }]
        : []),
    ]);
  }
  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    send(draft);
  }
  const total = state.entries.reduce((sum, entry) => sum + entry.amount, 0);
  return (
    <div className="container-page">
      <div className="mx-auto max-w-[1100px]">
        <h2 className="border-b border-line pb-4 text-[clamp(30px,4.4vw,48px)] font-semibold tracking-[-0.025em] text-white">
          Interactive Demo
        </h2>
        <p className="body-copy mt-4">
          Type /register to start. This is a local simulation; nothing is sent
          to WhatsApp or Google Sheets. Reload to reset.
        </p>
        <div className="mt-6 grid gap-5 lg:grid-cols-2">
          <div className="flex h-[610px] flex-col overflow-hidden border border-line bg-surface">
            <div className="flex items-center gap-3 border-b border-line bg-[#111] px-4 py-3">
              <span
                aria-hidden="true"
                className="flex h-9 w-9 items-center justify-center rounded-full bg-[#22c55e] text-sm font-bold text-black"
              >
                $
              </span>
              <div>
                <p className="text-sm font-semibold text-white">SPENDLY</p>
                <p className="text-[11px] text-dim">
                  Financial Tracker Bot · Simulation
                </p>
              </div>
            </div>
            <div
              ref={logRef}
              className="flex flex-1 flex-col gap-3 overflow-y-auto bg-[#0b0b0b] p-4"
              aria-live="polite"
              role="log"
            >
              {messages.length === 0 ? (
                <p className="m-auto text-center text-sm text-muted">
                  Type /register to begin.
                </p>
              ) : null}
              {messages.map((message) => (
                <p
                  key={message.id}
                  className={`max-w-[90%] rounded-lg px-3 py-2 text-sm leading-snug whitespace-pre-line text-white ${message.from === "you" ? "self-end bg-[#0f5132]" : "self-start bg-[#1f1f1f]"}`}
                >
                  {message.text}
                </p>
              ))}
            </div>
            {state.registered ? (
              <div
                className="flex flex-wrap gap-2 border-t border-line p-3"
                aria-label="Suggested commands"
              >
                {spendlyCommands.map((command) => (
                  <button
                    key={command}
                    type="button"
                    className="btn-pill btn-pill--compact normal-case"
                    onClick={() => send(command)}
                  >
                    {command}
                  </button>
                ))}
              </div>
            ) : null}
            <form
              onSubmit={handleSubmit}
              className="flex gap-2 border-t border-line bg-[#111] p-3"
            >
              <label htmlFor="chat-demo-input" className="sr-only">
                Message
              </label>
              <input
                id="chat-demo-input"
                value={draft}
                onChange={(event) => setDraft(event.target.value)}
                autoComplete="off"
                placeholder={
                  state.registered ? "Enter a command" : "Type /register"
                }
                className="min-w-0 flex-1 rounded-full border border-line bg-surface px-4 py-2.5 text-sm text-white placeholder:text-dim focus:border-white focus:outline-none"
              />
              <button type="submit" className="btn-pill btn-pill--compact">
                Send
              </button>
            </form>
          </div>
          <div className="flex min-h-[350px] flex-col overflow-hidden border border-line bg-surface lg:h-[610px]">
            <div className="border-b border-line px-4 py-3">
              <p className="micro">Demo Dashboard</p>
            </div>
            <div className="grid grid-cols-2 gap-px border-b border-line bg-line">
              <div className="bg-surface p-4">
                <p className="micro">Total expenses</p>
                <p className="mt-2 text-xl font-semibold text-white">
                  {rupiah(total)}
                </p>
              </div>
              <div className="bg-surface p-4">
                <p className="micro">Transactions</p>
                <p className="mt-2 text-xl font-semibold text-white">
                  {state.entries.length}
                </p>
              </div>
            </div>
            <div className="flex-1 overflow-auto p-4">
              <table className="w-full text-left text-sm text-white">
                <thead className="micro">
                  <tr>
                    <th className="pb-3">Category</th>
                    <th className="pb-3">Amount</th>
                    <th className="pb-3">Method</th>
                  </tr>
                </thead>
                <tbody>
                  {state.entries.map((entry, i) => (
                    <tr key={i} className="border-t border-line">
                      <td className="py-3">{entry.category}</td>
                      <td className="py-3 tabular-nums">
                        {rupiah(entry.amount)}
                      </td>
                      <td className="py-3">{entry.method}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
              {!state.entries.length ? (
                <p className="mt-4 text-sm text-dim">No transactions yet.</p>
              ) : null}
            </div>
            <p className="border-t border-line px-4 py-3 text-xs text-muted">
              Local demo · {state.quota}/15 requests remaining
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
