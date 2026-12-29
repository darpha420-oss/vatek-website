import { useEffect, useState } from "react";

export function LoadingScreen() {
  const [progress, setProgress] = useState(0);
  const [done, setDone] = useState(false);
  const [hidden, setHidden] = useState(false);

  useEffect(() => {
    if (typeof window === "undefined") return;
    // Only show once per session
    if (sessionStorage.getItem("vatek_loaded") === "1") {
      setHidden(true);
      return;
    }

    let raf = 0;
    const start = performance.now();
    const duration = 1600;

    const tick = (now: number) => {
      const t = Math.min(1, (now - start) / duration);
      // ease-out cubic
      const eased = 1 - Math.pow(1 - t, 3);
      setProgress(Math.floor(eased * 100));
      if (t < 1) {
        raf = requestAnimationFrame(tick);
      } else {
        setDone(true);
        sessionStorage.setItem("vatek_loaded", "1");
        setTimeout(() => setHidden(true), 700);
      }
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, []);

  if (hidden) return null;

  return (
    <div
      className={`fixed inset-0 z-[100] flex items-center justify-center bg-background transition-all duration-700 ${
        done ? "opacity-0 pointer-events-none -translate-y-4" : "opacity-100"
      }`}
      aria-hidden={done}
    >
      {/* grid background */}
      <div className="absolute inset-0 grid-bg opacity-60" />

      {/* scanlines */}
      <div
        className="absolute inset-0 pointer-events-none opacity-[0.06]"
        style={{
          backgroundImage:
            "repeating-linear-gradient(0deg, var(--ink) 0 1px, transparent 1px 4px)",
        }}
      />

      {/* corner brackets */}
      <CornerBrackets />

      <div className="relative z-10 w-[min(92vw,560px)] px-6">
        {/* status pill */}
        <div className="flex items-center justify-between mb-6">
          <div className="inline-flex items-center gap-2 bg-[var(--cyan-neo)] brutal-border-thick brutal-shadow-sm px-3 py-1.5">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-foreground opacity-70" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-foreground" />
            </span>
            <span className="font-mono text-[11px] tracking-widest uppercase">
              Sistema · Online
            </span>
          </div>
          <span className="font-mono text-[11px] tracking-widest uppercase text-muted-foreground hidden sm:inline">
            MZ · v1.0
          </span>
        </div>

        {/* Logo / name with reveal */}
        <div className="overflow-hidden brutal-border-thick brutal-shadow bg-background">
          <div className="relative px-6 py-8 sm:py-10 overflow-hidden">
            <h1
              className="text-6xl sm:text-7xl md:text-8xl leading-none select-none"
              style={{ letterSpacing: "-0.04em" }}
            >
              <span className="inline-block animate-[slide-up_0.7s_ease-out_both]">
                VA
              </span>
              <span
                className="inline-block text-[var(--cyan-neo)] [text-shadow:3px_3px_0_var(--ink)] animate-[slide-up_0.7s_ease-out_0.1s_both]"
              >
                TEK
              </span>
            </h1>
            <p className="mt-3 font-mono text-[11px] sm:text-xs tracking-[0.3em] uppercase text-muted-foreground animate-[fade-in_0.6s_ease-out_0.4s_both]">
              Tecnologia · Cibersegurança · Websites
            </p>

            {/* sweep */}
            <div
              className="absolute inset-y-0 -left-1/3 w-1/3 pointer-events-none"
              style={{
                background:
                  "linear-gradient(90deg, transparent, color-mix(in oklab, var(--cyan-neo) 55%, transparent), transparent)",
                animation: "sweep 1.6s ease-in-out infinite",
              }}
            />
          </div>

          {/* progress bar */}
          <div className="border-t-4 border-foreground">
            <div className="flex items-center justify-between px-4 py-2 font-mono text-[11px] tracking-widest uppercase">
              <span>Inicializando</span>
              <span className="tabular-nums">{progress.toString().padStart(3, "0")}%</span>
            </div>
            <div className="h-3 w-full bg-secondary border-t-4 border-foreground relative overflow-hidden">
              <div
                className="h-full bg-foreground transition-[width] duration-100 ease-out"
                style={{ width: `${progress}%` }}
              />
              <div
                className="absolute inset-0 stripes-bg opacity-20 pointer-events-none"
              />
            </div>
          </div>
        </div>

        {/* console lines */}
        <div className="mt-5 font-mono text-[11px] sm:text-xs tracking-wider text-muted-foreground space-y-1">
          <ConsoleLine delay={0.1} text="> conexao_segura :: estabelecida" />
          <ConsoleLine delay={0.35} text="> modulos :: carregados" />
          <ConsoleLine delay={0.6} text="> interface :: pronta" />
        </div>
      </div>

      <style>{`
        @keyframes sweep {
          0% { transform: translateX(0); }
          100% { transform: translateX(500%); }
        }
        @keyframes slide-up {
          0% { transform: translateY(110%); opacity: 0; }
          100% { transform: translateY(0); opacity: 1; }
        }
        @keyframes type-in {
          0% { opacity: 0; transform: translateX(-6px); }
          100% { opacity: 1; transform: translateX(0); }
        }
      `}</style>
    </div>
  );
}

function ConsoleLine({ text, delay }: { text: string; delay: number }) {
  return (
    <div
      className="opacity-0"
      style={{
        animation: `type-in 0.4s ease-out ${delay}s forwards`,
      }}
    >
      {text}
      <span className="inline-block w-2 h-3 bg-foreground/70 ml-1 align-middle animate-pulse" />
    </div>
  );
}

function CornerBrackets() {
  const cls =
    "absolute w-10 h-10 border-foreground pointer-events-none";
  return (
    <>
      <div className={`${cls} top-4 left-4 border-t-4 border-l-4`} />
      <div className={`${cls} top-4 right-4 border-t-4 border-r-4`} />
      <div className={`${cls} bottom-4 left-4 border-b-4 border-l-4`} />
      <div className={`${cls} bottom-4 right-4 border-b-4 border-r-4`} />
    </>
  );
}
