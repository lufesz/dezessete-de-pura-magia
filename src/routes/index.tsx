import { createFileRoute } from "@tanstack/react-router";
import { useCallback, useEffect, useRef, useState, type MouseEvent } from "react";
import { burst, rain } from "@/components/birthday/confetti";
import { BALLOON_LINES, CAKE_LINES, CARDS, DONT_CLICK } from "@/components/birthday/content";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Camila, 17 — um presente do Lufe" },
      { name: "description", content: "Um site feito à mão pros 17 anos da Camila. Clica em tudo." },
    ],
  }),
  component: Index,
});

type SecretId = "seventeen" | "balloons" | "cherry" | "dontclick" | "lufe";
const SECRETS: { id: SecretId; hint: string; found: string }[] = [
  { id: "seventeen", hint: "O número grande lá em cima tem paciência limitada.", found: "Insistiu no 17." },
  { id: "balloons", hint: "Nenhum balão sobrevive.", found: "Massacre de balões." },
  { id: "cherry", hint: "Tem uma cereja no bolo. Ela tá pedindo pra ser roubada.", found: "Roubou a cereja." },
  { id: "dontclick", hint: "Desobedecer, como sempre.", found: "Clicou no que não devia." },
  { id: "lufe", hint: "Digita o nome do responsável por isso tudo (ou toca na assinatura dele).", found: "Chamou o Lufe." },
];

const BALLOON_COLORS = ["var(--primary)", "var(--accent)", "var(--lilac)"];

function at(e: MouseEvent) {
  return { x: e.clientX, y: e.clientY };
}

function Index() {
  const [started, setStarted] = useState(false);
  const [found, setFound] = useState<SecretId[]>([]);
  const [whisper, setWhisper] = useState<string | null>(null);
  const [showHints, setShowHints] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);

  const say = useCallback((msg: string) => {
    setWhisper(msg);
    if (timer.current) clearTimeout(timer.current);
    timer.current = setTimeout(() => setWhisper(null), 3800);
  }, []);

  const discover = useCallback(
    (id: SecretId, msg: string) => {
      setFound((f) => {
        if (f.includes(id)) return f;
        const next = [...f, id];
        say(next.length === SECRETS.length ? "Achou todos os segredos. Vai lá no fim da carta." : `Segredo encontrado: ${msg}`);
        rain();
        return next;
      });
    },
    [say],
  );

  // Easter egg: typing "lufe"
  useEffect(() => {
    let buf = "";
    const onKey = (e: KeyboardEvent) => {
      buf = (buf + e.key.toLowerCase()).slice(-4);
      if (buf === "lufe") discover("lufe", "Oi. Tô aqui. Sempre tô, na real.");
    };
    addEventListener("keydown", onKey);
    return () => removeEventListener("keydown", onKey);
  }, [discover]);

  return (
    <main className="grain relative min-h-screen overflow-x-hidden text-foreground">
      <Intro started={started} onStart={(e) => { setStarted(true); burst(e.clientX, e.clientY, 90); }} onSecret={() => discover("seventeen", "17. Não 18. Ainda não. Calma.")} say={say} />

      {started && (
        <>
          <Balloons onAll={() => discover("balloons", "Nenhum balão foi poupado.")} />
          <Cake onCherry={() => discover("cherry", "Era decoração. Você comeu mesmo assim.")} />
          <Cards say={say} />
          <DontClick onDone={() => discover("dontclick", "Previsível. Adorável, mas previsível.")} />
          <Letter allSecrets={found.length === SECRETS.length} onSign={() => discover("lufe", "Oi. Tô aqui. Sempre tô, na real.")} />
          <footer className="relative z-10 px-6 pb-16 pt-4 text-center text-sm text-muted-foreground">
            feito pelo Lufe, num número vergonhoso de madrugadas · dez/2026
            <span className="mt-2 block text-xs opacity-70">(no computador, tenta digitar meu nome em qualquer lugar)</span>
          </footer>

          <button
            onClick={() => setShowHints((s) => !s)}
            className="fixed right-4 top-4 z-50 rounded-full border border-border bg-card/80 px-4 py-2 text-sm font-medium backdrop-blur transition hover:border-accent"
            aria-expanded={showHints}
          >
            ✦ segredos {found.length}/{SECRETS.length}
          </button>
          {showHints && (
            <div className="rise fixed right-4 top-16 z-50 w-72 rounded-2xl border border-border bg-card/95 p-4 text-sm shadow-2xl backdrop-blur">
              <p className="mb-3 font-display italic text-accent">Tem coisa escondida. Umas dicas:</p>
              <ul className="space-y-2">
                {SECRETS.map((s) => (
                  <li key={s.id} className={found.includes(s.id) ? "text-accent" : "text-muted-foreground"}>
                    {found.includes(s.id) ? `✓ ${s.found}` : `· ${s.hint}`}
                  </li>
                ))}
              </ul>
            </div>
          )}
        </>
      )}

      <div aria-live="polite" className="pointer-events-none fixed inset-x-0 bottom-6 z-50 flex justify-center px-4">
        {whisper && (
          <p key={whisper} className="rise max-w-md rounded-full border border-accent/40 bg-card/95 px-5 py-3 text-center text-sm shadow-xl backdrop-blur">
            {whisper}
          </p>
        )}
      </div>
    </main>
  );
}

function Section({ id, kicker, title, children }: { id: string; kicker: string; title: string; children: React.ReactNode }) {
  return (
    <section id={id} className="relative z-10 mx-auto max-w-5xl px-5 py-20 sm:py-28">
      <p className="mb-3 text-xs font-semibold uppercase tracking-[0.3em] text-accent">{kicker}</p>
      <h2 className="mb-10 max-w-2xl font-display text-4xl leading-tight sm:text-5xl">{title}</h2>
      {children}
    </section>
  );
}

const SEVENTEEN_REPLIES = ["hm?", "sim, é 17", "continua sendo 17", "não vai virar 18 só porque você clicou", "insistente…", "ok, ok"];

function Intro({ started, onStart, onSecret, say }: { started: boolean; onStart: (e: MouseEvent) => void; onSecret: () => void; say: (m: string) => void }) {
  const [clicks, setClicks] = useState(0);
  const [wob, setWob] = useState(0);
  return (
    <header className="relative z-10 flex min-h-screen flex-col items-center justify-center px-6 text-center">
      <p className="rise mb-6 font-hand text-2xl text-primary sm:text-3xl">psiu, Camila.</p>
      <button
        key={wob}
        aria-label="Dezessete"
        onClick={(e) => {
          const n = clicks + 1;
          setClicks(n);
          setWob((w) => w + 1);
          burst(e.clientX, e.clientY, 14, 0.6);
          if (n >= 7) onSecret();
          else say(SEVENTEEN_REPLIES[n - 1] ?? "…");
        }}
        className={`rise gold-text select-none font-display text-[9rem] font-bold leading-none sm:text-[14rem] ${wob ? "wobble" : ""}`}
        style={{ animationDelay: ".15s" }}
      >
        17
      </button>
      <h1 className="rise mt-4 max-w-xl font-display text-2xl italic sm:text-3xl" style={{ animationDelay: ".3s" }}>
        Isso aqui não é um cartão. Bom, é. Mas é um cartão que deu trabalho.
      </h1>
      {!started ? (
        <button
          onClick={onStart}
          className="rise mt-10 rounded-full bg-primary px-8 py-4 font-semibold text-primary-foreground shadow-[0_10px_40px_-10px_var(--primary)] transition hover:scale-105"
          style={{ animationDelay: ".5s" }}
        >
          Abrir o presente
        </button>
      ) : (
        <a href="#baloes" className="rise mt-10 text-sm text-muted-foreground underline-offset-4 hover:underline">
          desce aí ↓
        </a>
      )}
      <p className="rise mt-6 text-xs text-muted-foreground" style={{ animationDelay: ".7s" }}>
        regra única: clica em tudo.
      </p>
    </header>
  );
}

function Balloons({ onAll }: { onAll: () => void }) {
  const total = BALLOON_LINES.length;
  const [popped, setPopped] = useState<number[]>([]);
  const [last, setLast] = useState("Esses aqui eu enchi no pulmão. Faz o que quiser com eles.");
  return (
    <Section id="baloes" kicker="1 · aquecimento" title="Primeiro, os balões. Tradição é tradição.">
      <p className="mb-8 min-h-6 text-lg text-muted-foreground" aria-live="polite">{last}</p>
      <div className="flex flex-wrap justify-center gap-x-4 gap-y-8 sm:gap-x-8">
        {BALLOON_LINES.map((line, i) => {
          const isPopped = popped.includes(i);
          const tilt = `${((i * 37) % 14) - 7}deg`;
          return (
            <button
              key={i}
              aria-label={`Estourar balão ${i + 1}`}
              disabled={isPopped}
              onClick={(e) => {
                const p = at(e);
                burst(p.x, p.y, 28, 0.8);
                const next = [...popped, i];
                setPopped(next);
                if (next.length === total) {
                  setLast("Todos. Sem exceção. Eu tô um pouco preocupado com você.");
                  onAll();
                } else setLast(line);
              }}
              className={`balloon relative flex h-28 w-20 flex-col items-center sm:h-32 sm:w-24 ${isPopped ? "popped" : ""}`}
              style={{ ["--tilt" as string]: tilt, animationDelay: `${i * 60}ms` }}
            >
              <span
                className="block h-24 w-20 rounded-[50%_50%_48%_48%/55%_55%_45%_45%] sm:h-28 sm:w-24"
                style={{ background: `radial-gradient(circle at 32% 28%, oklch(1 0 0 / 55%), transparent 30%), ${BALLOON_COLORS[i % 3]}` }}
              />
              <span className="h-6 w-px bg-foreground/40" />
            </button>
          );
        })}
      </div>
      <p className="mt-8 text-center text-sm text-muted-foreground">{popped.length}/{total} estourados</p>
    </Section>
  );
}

function Cake({ onCherry }: { onCherry: () => void }) {
  const N = 17;
  const [lit, setLit] = useState<boolean[]>(() => Array(N).fill(true));
  const [smoke, setSmoke] = useState<number[]>([]);
  const [relit, setRelit] = useState(false);
  const [cherry, setCherry] = useState(true);
  const left = lit.filter(Boolean).length;
  const ref = useRef<HTMLDivElement>(null);

  const blow = (idx: number[]) => {
    setLit((l) => {
      const n = l.map((v, i) => (idx.includes(i) ? false : v));
      if (n.every((v) => !v) && l.some(Boolean)) {
        const r = ref.current?.getBoundingClientRect();
        setTimeout(() => (r ? burst(r.left + r.width / 2, r.top + 40, 120, 1.3) : rain()), 250);
      }
      return n;
    });
    setSmoke((s) => [...s, ...idx]);
  };

  const msg = left === N ? (relit ? CAKE_LINES.relit : CAKE_LINES.idle) : left === 0 ? CAKE_LINES.done : CAKE_LINES.partial(left);

  return (
    <Section id="bolo" kicker="2 · a parte obrigatória" title="Faz um pedido. Um bom, por favor.">
      <p className="mb-10 min-h-12 max-w-xl text-lg text-muted-foreground" aria-live="polite">{msg}</p>
      <div ref={ref} className="mx-auto flex max-w-lg flex-col items-center">
        <div className="relative z-10 flex h-24 w-full items-end justify-center gap-[2px] px-6 sm:gap-1">
          {lit.map((on, i) => {
            const lift = Math.round(Math.sin((i / (N - 1)) * Math.PI) * 18);
            return (
              <button
                key={i}
                aria-label={on ? `Apagar vela ${i + 1}` : `Vela ${i + 1} apagada`}
                onClick={() => on && blow([i])}
                className="relative flex w-4 flex-col items-center sm:w-5"
                style={{ marginBottom: lift }}
              >
                {on ? (
                  <span className="flame mb-0.5 block h-5 w-2.5 rounded-[50%_50%_50%_50%/60%_60%_40%_40%] bg-[radial-gradient(circle_at_50%_70%,var(--paper),var(--accent)_55%,var(--primary))] shadow-[0_0_14px_var(--accent)]" />
                ) : (
                  <span className="mb-0.5 block h-5 w-2.5">
                    {smoke.includes(i) && <span className="smoke block h-3 w-3 rounded-full bg-foreground/30 blur-[2px]" />}
                  </span>
                )}
                <span className="block h-10 w-1.5 rounded-sm sm:w-2" style={{ background: `repeating-linear-gradient(160deg, var(--paper) 0 4px, ${BALLOON_COLORS[i % 3]} 4px 8px)` }} />
              </button>
            );
          })}
        </div>
        <div className="relative -mt-3 h-20 w-[88%] rounded-t-[2rem] bg-[linear-gradient(var(--primary),oklch(0.62_0.17_350))] shadow-inner">
          <div className="absolute inset-x-0 top-0 h-6 rounded-t-[2rem] bg-paper" style={{ maskImage: "radial-gradient(circle at 10px 22px, transparent 9px, black 10px)", maskSize: "20px 100%" }} />
          {cherry && (
            <button
              aria-label="Cereja"
              onClick={(e) => { setCherry(false); burst(e.clientX, e.clientY, 30); onCherry(); }}
              className="absolute top-3 left-1/2 z-20 grid h-14 w-14 -translate-x-1/2 place-items-center transition hover:scale-125"
            >
              <span className="relative block h-8 w-8 rounded-full bg-destructive shadow-[inset_-3px_-3px_0_oklch(0_0_0/25%),0_0_14px_var(--destructive)]">
                <span className="absolute -top-3 left-1/2 block h-4 w-1 -rotate-12 rounded-full bg-[oklch(0.45_0.1_140)]" />
              </span>
            </button>
          )}
        </div>
        <div className="h-24 w-full rounded-t-[1.5rem] bg-[linear-gradient(var(--lilac),oklch(0.55_0.14_300))]">
          <p className="pt-8 text-center font-hand text-3xl text-paper">Camila · 17</p>
        </div>
        <div className="h-3 w-[110%] rounded-full bg-accent/80" />
      </div>
      <div className="mt-10 flex flex-wrap justify-center gap-3">
        <button
          disabled={left === 0}
          onClick={() => blow(lit.map((_, i) => i))}
          className="rounded-full bg-accent px-6 py-3 font-semibold text-accent-foreground transition hover:scale-105 disabled:opacity-40 disabled:hover:scale-100"
        >
          Soprar tudo de uma vez
        </button>
        <button
          disabled={left === N}
          onClick={() => { setLit(Array(N).fill(true)); setSmoke([]); setRelit(true); }}
          className="rounded-full border border-border px-6 py-3 font-medium transition hover:border-accent disabled:opacity-40"
        >
          Acender de novo
        </button>
      </div>
    </Section>
  );
}

function Cards({ say }: { say: (m: string) => void }) {
  const [open, setOpen] = useState<number[]>([]);
  const all = open.length === CARDS.length;
  return (
    <Section id="motivos" kicker="3 · a lista" title="17 motivos. Um por ano. Alguns são elogio.">
      <p className="mb-8 text-muted-foreground">Clica pra virar. Tem uma que é pegadinha, mas você vai descobrir sozinha.</p>
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4 lg:grid-cols-4">
        {CARDS.map((c, i) => {
          const isOpen = open.includes(i);
          return (
            <button
              key={i}
              onClick={() => {
                if (isOpen) return setOpen(open.filter((x) => x !== i));
                const next = [...open, i];
                setOpen(next);
                if (next.length === CARDS.length) { rain(); say("Leu as 17. Agora não tem como fingir que não leu."); }
              }}
              aria-label={isOpen ? `${c.front}: ${c.body}` : `Virar ${c.front}`}
              className={`flip h-60 text-left sm:h-64 ${isOpen ? "open" : ""} ${i === 16 ? "col-span-2 sm:col-span-3 lg:col-span-1" : ""}`}
            >
              <div className="flip-inner relative h-full w-full">
                <div className="face absolute inset-0 flex flex-col justify-between rounded-2xl border border-border bg-[linear-gradient(150deg,var(--secondary),var(--card))] p-5 transition hover:border-accent/60">
                  <span className="font-display text-5xl text-accent/90">{String(i + 1).padStart(2, "0")}</span>
                  <span className="text-xs uppercase tracking-widest text-muted-foreground">{c.tag}</span>
                </div>
                <div className="face face-back absolute inset-0 overflow-auto rounded-2xl bg-paper p-5 text-paper-foreground">
                  <p className="mb-2 font-hand text-xl text-primary">{c.front}</p>
                  <p className="text-sm leading-relaxed">{c.body}</p>
                </div>
              </div>
            </button>
          );
        })}
      </div>
      <p className="mt-6 text-center text-sm text-muted-foreground">
        {all ? "Todas abertas. Eu tinha mais, mas aí não seria 17." : `${open.length} de ${CARDS.length} lidas`}
      </p>
    </Section>
  );
}

function DontClick({ onDone }: { onDone: () => void }) {
  const [n, setN] = useState(0);
  const [pos, setPos] = useState({ x: 0, y: 0 });
  const done = n >= DONT_CLICK.length - 1;
  return (
    <section className="relative z-10 mx-auto flex max-w-3xl flex-col items-center px-5 py-16 text-center">
      <p className="mb-6 text-sm text-muted-foreground">intervalo comercial</p>
      <button
        onClick={(e) => {
          const next = Math.min(n + 1, DONT_CLICK.length - 1);
          setN(next);
          if (next === 2 || next === 3) setPos({ x: (Math.random() - 0.5) * 160, y: (Math.random() - 0.5) * 40 });
          else setPos({ x: 0, y: 0 });
          if (next === DONT_CLICK.length - 1 && !done) { burst(e.clientX, e.clientY, 80); onDone(); }
        }}
        className="rounded-full border-2 border-destructive/70 bg-destructive/15 px-8 py-4 font-semibold transition-transform duration-300"
        style={{ transform: `translate(${pos.x}px, ${pos.y}px)` }}
      >
        {done ? "Ok, você venceu" : "Não clica aqui"}
      </button>
      <p className="mt-6 min-h-6 font-display text-xl italic" aria-live="polite">{n > 0 ? DONT_CLICK[n] : ""}</p>
      {done && (
        <p className="rise mt-4 max-w-md rounded-2xl bg-card p-5 text-left text-sm leading-relaxed text-muted-foreground">
          Vale-um-pedido-qualquer, emitido por Lufe. Pode ser um favor, uma call de madrugada pra ouvir desabafo, assistir aquela série que ninguém quer ver junto, ou jogar o jogo que eu odeio.
          Sem prazo de validade. Printa isso, porque eu vou fingir que esqueci.
        </p>
      )}
    </section>
  );
}

function Letter({ allSecrets, onSign }: { allSecrets: boolean; onSign: () => void }) {
  const [open, setOpen] = useState(false);
  return (
    <Section id="carta" kicker="4 · por último" title="Agora a parte que eu não ia conseguir falar em voz alta.">
      {!open ? (
        <button
          onClick={(e) => { setOpen(true); burst(e.clientX, e.clientY, 50); }}
          className="group mx-auto flex aspect-[3/2] w-full max-w-md flex-col items-center justify-center rounded-2xl bg-paper text-paper-foreground shadow-2xl transition hover:-rotate-1 hover:scale-[1.02]"
        >
          <span className="mb-3 grid h-14 w-14 place-items-center rounded-full bg-primary font-display text-xl text-primary-foreground shadow-lg">L</span>
          <span className="font-hand text-3xl">pra Camila</span>
          <span className="mt-2 text-xs opacity-60">abrir com calma</span>
        </button>
      ) : (
        <article className="rise mx-auto max-w-2xl rounded-2xl bg-paper px-6 py-10 text-paper-foreground shadow-2xl sm:px-12 sm:py-14">
          <div className="space-y-5 text-[1.05rem] leading-relaxed">
            <p className="font-hand text-3xl text-primary">Camila,</p>
            <p>Se você chegou até aqui, parabéns: você leu mais coisa minha hoje do que no ano inteiro de mensagem. Eu sei que você pula os textões. Esse você não pula.</p>
            <p>Eu ia fazer só uma mensagem de "parabéns, tudo de bom, muita saúde". Aí comecei a escrever e percebi que ia ser a mesma coisa que eu mando pra tia do meu pai. E você não é a tia do meu pai. Então virou isso aqui, que é basicamente o meu jeito de dizer muita coisa sem você ver minha cara enquanto digo (vantagem de ser amizade de internet, aproveitei).</p>
            <p>Dezessete é uma idade esquisita. Todo mundo começa a perguntar o que você vai fazer da vida, como se você tivesse que saber. Você não tem. Eu também não sei da minha. Mas eu sei que, seja lá o que você escolher, você vai fazer do seu jeito, reclamando um pouco no caminho, e vai dar certo. Eu já vi você fazer isso antes.</p>
            <p>Uma coisa que eu nunca falei direito: é engraçado como alguém que começou como um nome no Discord virou amiga de verdade. Ter você por perto, mesmo do outro lado de uma tela, deixa as coisas mais leves. Os dias ruins ficam menos ruins quando você manda alguma coisa aleatória do nada. Os bons ficam melhores quando eu posso te contar. Não sei se você sabe disso. Agora sabe.</p>
            <p>Então é isso. Feliz aniversário. Continua sendo chata comigo, continua sumindo da call no meio da conversa, continua rindo antes da piada acabar. Só não some. Esse é o único pedido que eu fiz pra mim.</p>
            <p className="pt-2">Com carinho de verdade (e um pouco de vergonha de ter escrito isso),</p>
            <button onClick={onSign} aria-label="Assinatura do Lufe" className="font-hand text-4xl text-primary transition hover:-rotate-3">Lufe</button>
            {allSecrets ? (
              <p className="rise border-t border-paper-foreground/15 pt-5 text-sm">
                P.S. Você achou os cinco segredos. Claro que achou. Eu escondi pensando exatamente em como você ia mexer em tudo, então, de certa forma, esse site inteiro foi feito do jeito que você é. Te devo um nitro por ter visto tudo. Cobrar é com você.
              </p>
            ) : (
              <p className="border-t border-paper-foreground/15 pt-5 text-sm opacity-70">
                P.S. Ainda tem segredo escondido por aí. Quando achar todos, esse P.S. muda.
              </p>
            )}
          </div>
        </article>
      )}
    </Section>
  );
}
