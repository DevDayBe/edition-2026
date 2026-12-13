import { useState, type FormEvent } from "react";
import { sendChat, type ChatTurn } from "../api";

const suggestions = [
  "Quels équipements sont en alerte ?",
  "Résume l'état du site de Bruxelles",
  "Que se passe-t-il sur EVSE-LGE-01 ?",
];

export function ChatPanel() {
  const [turns, setTurns] = useState<ChatTurn[]>([]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function ask(question: string) {
    if (!question.trim() || loading) return;
    const next: ChatTurn[] = [...turns, { role: "user", content: question.trim() }];
    setTurns(next);
    setInput("");
    setLoading(true);
    setError(null);
    try {
      const { reply } = await sendChat(next);
      setTurns([...next, { role: "assistant", content: reply }]);
    } catch (e) {
      setError((e as Error).message);
    } finally {
      setLoading(false);
    }
  }

  function onSubmit(e: FormEvent) {
    e.preventDefault();
    void ask(input);
  }

  return (
    <div className="card chat">
      <h2>Assistant</h2>
      <div className="chat-log">
        {turns.length === 0 && (
          <div className="suggestions">
            {suggestions.map((s) => (
              <button key={s} className="ghost" onClick={() => void ask(s)}>
                {s}
              </button>
            ))}
          </div>
        )}
        {turns.map((t, i) => (
          <div key={i} className={`bubble bubble-${t.role}`}>
            {t.content}
          </div>
        ))}
        {loading && <div className="bubble bubble-assistant muted">…</div>}
      </div>
      {error && <div className="banner">{error}</div>}
      <form onSubmit={onSubmit} className="chat-form">
        <input value={input} onChange={(e) => setInput(e.target.value)} placeholder="Pose une question sur le parc…" />
        <button type="submit" disabled={loading || !input.trim()}>
          Envoyer
        </button>
      </form>
    </div>
  );
}
