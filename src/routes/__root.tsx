import { Outlet, Link, createRootRoute, HeadContent, Scripts, useRouterState } from "@tanstack/react-router";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { LoadingScreen } from "@/components/LoadingScreen";

import appCss from "../styles.css?url";

function NotFoundComponent() {
  return (
    <div className="flex min-h-screen flex-col">
      <Header />
      <div className="flex-1 flex items-center justify-center px-4 py-24">
        <div className="max-w-md text-center">
          <div className="inline-block bg-[var(--cyan-neo)] brutal-border-thick brutal-shadow px-6 py-2 mb-6">
            <span className="font-mono text-sm tracking-widest">ERROR 404</span>
          </div>
          <h1 className="text-7xl md:text-8xl">404</h1>
          <h2 className="mt-4 text-2xl">Página não encontrada</h2>
          <p className="mt-3 text-muted-foreground">
            A página que procura não existe ou foi movida.
          </p>
          <div className="mt-8">
            <Link
              to="/"
              className="inline-flex items-center justify-center bg-foreground text-background brutal-border-thick brutal-shadow brutal-hover px-6 py-3 font-display uppercase tracking-wide"
            >
              Voltar ao Início
            </Link>
          </div>
        </div>
      </div>
      <Footer />
    </div>
  );
}

export const Route = createRootRoute({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { title: "VATEK — Tecnologia, Cibersegurança e Websites em Moçambique" },
      {
        name: "description",
        content:
          "Empresa de tecnologia em Moçambique. Criação de websites profissionais, cibersegurança, IA e infraestrutura digital para empresas.",
      },
      { name: "author", content: "VATEK" },
      { name: "theme-color", content: "#000000" },
      { property: "og:type", content: "website" },
      { property: "og:site_name", content: "VATEK" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [
      { rel: "stylesheet", href: appCss },
      { rel: "preload", href: "/fonts/fonts.css", as: "style" },
      { rel: "stylesheet", href: "/fonts/fonts.css" },
    ],
  }),
  shellComponent: RootShell,
  component: RootComponent,
  notFoundComponent: NotFoundComponent,
});

function RootShell({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt">
      <head>
        <HeadContent />
      </head>
      <body>
        {children}
        <Scripts />
      </body>
    </html>
  );
}

function RootComponent() {
  const pathname = useRouterState({ select: (s) => s.location.pathname });

  if (pathname.startsWith("/admin")) {
    return (
      <div className="min-h-screen bg-background">
        <Outlet />
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <LoadingScreen />
      <Header />
      <main className="flex-1">
        <Outlet />
      </main>
      <Footer />
    </div>
  );
}
