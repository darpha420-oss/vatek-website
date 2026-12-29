import { useMemo, useState } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { listPublishedFn } from "@/cms/functions";
import { BrutalLink } from "@/components/BrutalButton";

export const Route = createFileRoute("/blog/")({
  loader: async () => ({ posts: await listPublishedFn() }),
  head: () => ({
    meta: [
      { title: "Blog VATEK — Tecnologia, Cibersegurança e Transformação Digital" },
      {
        name: "description",
        content:
          "Notícias e artigos sobre IA, cibersegurança, tecnologia e transformação digital em Moçambique e em África.",
      },
    ],
  }),
  component: BlogIndex,
});

function PostCard({ post, featured = false }: { post: BlogPost; featured?: boolean }) {
  return (
    <article className={`brutal-border-thick bg-background p-4 brutal-hover ${featured ? "brutal-shadow-sm" : ""}`}>
      {post.cover_image && (
        <img src={post.cover_image} alt={post.title} className="mb-4 h-40 w-full border-2 border-foreground object-cover" />
      )}
      <div className="mb-2 flex flex-wrap items-center gap-2 font-mono text-[10px] uppercase text-muted-foreground">
        {featured && <span className="bg-foreground px-1 text-[var(--cyan-neo)]">Destaque</span>}
        {post.category_name && <span className="bg-[var(--cyan-neo)] px-1 text-foreground">{post.category_name}</span>}
        <span>{post.published_at?.slice(0, 10)}</span>
        <span>· {post.views} vistas</span>
      </div>
      <h2 className={`font-display leading-tight ${featured ? "text-2xl" : "text-xl"}`}>
        <Link to="/blog/$slug" params={{ slug: post.slug }} className="hover:underline">
          {post.title}
        </Link>
      </h2>
      <p className="mt-2 line-clamp-3 text-sm text-muted-foreground">{post.excerpt}</p>
      <Link
        to="/blog/$slug"
        params={{ slug: post.slug }}
        className="mt-4 inline-block font-display text-xs uppercase tracking-wide underline decoration-2 underline-offset-4 hover:text-[var(--cyan-neo)]"
      >
        Ler artigo →
      </Link>
    </article>
  );
}

type BlogPost = Awaited<ReturnType<typeof listPublishedFn>>[number];

function BlogIndex() {
  const { posts } = Route.useLoaderData();
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState<string>("all");

  const categories = useMemo(() => {
    const counts = new Map<string, number>();
    for (const post of posts) {
      if (post.category_name) counts.set(post.category_name, (counts.get(post.category_name) ?? 0) + 1);
    }
    return [...counts.entries()].sort((a, b) => a[0].localeCompare(b[0], "pt"));
  }, [posts]);

  const filtering = query.trim() !== "" || category !== "all";
  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return posts.filter((post) => {
      if (category !== "all" && post.category_name !== category) return false;
      if (!q) return true;
      return [post.title, post.excerpt, post.category_name ?? "", post.keywords, post.tags]
        .join(" ")
        .toLowerCase()
        .includes(q);
    });
  }, [posts, query, category]);

  const featured = posts.filter((post) => post.featured === 1).slice(0, 3);
  const grid = filtering ? filtered : filtered.filter((post) => post.featured !== 1);

  return (
    <div className="mx-auto max-w-7xl px-4 py-16 md:px-8">
      <div className="mb-10 flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="mb-2 font-mono text-xs uppercase tracking-widest text-muted-foreground">Conhecimento VATEK</p>
          <h1 className="font-display text-4xl md:text-6xl">Blog</h1>
          <p className="mt-3 max-w-xl text-muted-foreground">
            Notícias e análises sobre IA, cibersegurança e transformação digital para empresas em Moçambique.
          </p>
        </div>
        <BrutalLink to="/contacto" variant="cyan">
          Falar com a VATEK
        </BrutalLink>
      </div>

      {!filtering && featured.length > 0 && (
        <section className="mb-12">
          <p className="mb-4 font-mono text-xs uppercase tracking-widest text-muted-foreground">Em destaque</p>
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {featured.map((post) => (
              <PostCard key={post.id} post={post} featured />
            ))}
          </div>
        </section>
      )}

      <div className="mb-8 brutal-border-thick bg-background p-4">
        <label htmlFor="blog-search" className="mb-2 block font-mono text-xs uppercase tracking-widest">
          Pesquisar notícias
        </label>
        <input
          id="blog-search"
          type="search"
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          placeholder="Ex.: IA, vulnerabilidade, Moçambique…"
          className="w-full brutal-border-thick bg-background px-4 py-3 font-medium focus:outline-none focus:bg-secondary"
        />
        <div className="mt-4 flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => setCategory("all")}
            className={`border-2 border-foreground px-3 py-1 font-mono text-xs uppercase tracking-wide ${
              category === "all" ? "bg-foreground text-[var(--cyan-neo)]" : "bg-background hover:bg-secondary"
            }`}
          >
            Todas ({posts.length})
          </button>
          {categories.map(([name, count]) => (
            <button
              key={name}
              type="button"
              onClick={() => setCategory(name)}
              className={`border-2 border-foreground px-3 py-1 font-mono text-xs uppercase tracking-wide ${
                category === name ? "bg-foreground text-[var(--cyan-neo)]" : "bg-background hover:bg-secondary"
              }`}
            >
              {name} ({count})
            </button>
          ))}
        </div>
      </div>

      <p className="mb-4 font-mono text-xs uppercase tracking-widest text-muted-foreground">
        {filtered.length} {filtered.length === 1 ? "artigo" : "artigos"}
        {category !== "all" ? ` · ${category}` : ""}
        {query.trim() ? ` · “${query.trim()}”` : ""}
      </p>

      {grid.length === 0 ? (
        <div className="brutal-border-thick p-8 font-mono text-sm">
          Nenhum artigo encontrado. Experimente outra pesquisa ou categoria.
        </div>
      ) : (
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {grid.map((post) => (
            <PostCard key={post.id} post={post} />
          ))}
        </div>
      )}
    </div>
  );
}
