import { useState } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { getPublishedFn, getRelatedFn } from "@/cms/functions";
import { Markdown } from "@/components/Markdown";

export const Route = createFileRoute("/blog/$slug")({
  loader: async ({ params }) => {
    const post = await getPublishedFn({ data: { slug: params.slug } });
    const related = post ? await getRelatedFn({ data: { slug: params.slug } }) : [];
    return { post, related };
  },
  head: ({ loaderData }) => ({
    meta: loaderData?.post
      ? [
          { title: `${loaderData.post.seo_title || loaderData.post.title} | VATEK` },
          { name: "description", content: loaderData.post.seo_description || loaderData.post.excerpt },
          { name: "keywords", content: loaderData.post.keywords },
          { property: "og:title", content: loaderData.post.title },
          { property: "og:description", content: loaderData.post.seo_description || loaderData.post.excerpt },
          { property: "og:type", content: "article" },
        ]
      : [{ title: "Artigo não encontrado | VATEK" }],
    links: loaderData?.post
      ? [{ rel: "canonical", href: `https://www.vatek.co.mz/blog/${loaderData.post.slug}` }]
      : [],
    scripts: loaderData?.post
      ? [
          {
            type: "application/ld+json",
            children: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "Article",
              headline: loaderData.post.title,
              description: loaderData.post.seo_description || loaderData.post.excerpt,
              datePublished: loaderData.post.published_at,
              dateModified: loaderData.post.updated_at,
              author: { "@type": "Organization", name: "VATEK" },
              publisher: { "@type": "Organization", name: "VATEK", url: "https://www.vatek.co.mz" },
              mainEntityOfPage: `https://www.vatek.co.mz/blog/${loaderData.post.slug}`,
              keywords: loaderData.post.keywords,
            }),
          },
        ]
      : [],
  }),
  component: BlogPost,
});

function ShareBar({ title, url }: { title: string; url: string }) {
  const [copied, setCopied] = useState(false);
  const text = encodeURIComponent(`${title} — VATEK`);
  const encoded = encodeURIComponent(url);
  const links = [
    { label: "WhatsApp", href: `https://wa.me/?text=${text}%20${encoded}` },
    { label: "X", href: `https://twitter.com/intent/tweet?text=${text}&url=${encoded}` },
    { label: "Facebook", href: `https://www.facebook.com/sharer/sharer.php?u=${encoded}` },
    { label: "LinkedIn", href: `https://www.linkedin.com/sharing/share-offsite/?url=${encoded}` },
  ];

  async function copy() {
    try {
      await navigator.clipboard.writeText(url);
    } catch {
      const area = document.createElement("textarea");
      area.value = url;
      area.style.position = "fixed";
      area.style.opacity = "0";
      document.body.appendChild(area);
      area.select();
      document.execCommand("copy");
      area.remove();
    }
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  }

  return (
    <div className="mt-8 flex flex-wrap items-center gap-2 border-y-2 border-foreground py-3">
      <span className="mr-2 font-mono text-xs uppercase tracking-widest text-muted-foreground">Partilhar</span>
      {links.map((link) => (
        <a
          key={link.label}
          href={link.href}
          target="_blank"
          rel="noopener noreferrer"
          className="border-2 border-foreground bg-background px-3 py-1 font-mono text-xs uppercase tracking-wide hover:bg-[var(--cyan-neo)]"
        >
          {link.label}
        </a>
      ))}
      <button
        type="button"
        onClick={copy}
        className="border-2 border-foreground bg-background px-3 py-1 font-mono text-xs uppercase tracking-wide hover:bg-[var(--cyan-neo)]"
      >
        {copied ? "Link copiado ✓" : "Copiar link"}
      </button>
    </div>
  );
}

function BlogPost() {
  const { post, related } = Route.useLoaderData();

  if (!post) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-24 text-center">
        <h1 className="font-display text-4xl">Artigo não encontrado</h1>
        <p className="mt-3 text-muted-foreground">Este artigo não existe ou ainda não foi publicado.</p>
        <Link to="/blog" className="mt-6 inline-block font-display uppercase underline">
          Voltar ao blog
        </Link>
      </div>
    );
  }

  const shareUrl = post.canonical || `https://www.vatek.co.mz/blog/${post.slug}`;

  return (
    <article className="mx-auto max-w-3xl px-4 py-16 md:px-8">
      <Link to="/blog" className="font-mono text-xs uppercase tracking-widest text-muted-foreground hover:underline">
        ← Blog
      </Link>
      <div className="mt-6 mb-2 flex flex-wrap items-center gap-2 font-mono text-[10px] uppercase text-muted-foreground">
        {post.category_name && <span className="bg-[var(--cyan-neo)] px-1 text-foreground">{post.category_name}</span>}
        <span>{post.published_at?.slice(0, 10)}</span>
        <span>· {post.views} vistas</span>
      </div>
      <h1 className="font-display text-4xl leading-none md:text-5xl">{post.title}</h1>
      <p className="mt-4 border-l-4 border-foreground pl-3 text-muted-foreground">{post.excerpt}</p>
      {post.cover_image && (
        <img src={post.cover_image} alt={post.title} className="mt-8 w-full border-4 border-foreground object-cover" />
      )}
      <ShareBar title={post.title} url={shareUrl} />
      <div className="mt-8">
        <Markdown content={post.content} />
      </div>
      <div className="mt-12 border-t-4 border-foreground pt-6">
        <p className="font-display text-xl">Precisa de ajuda com isto?</p>
        <Link
          to="/contacto"
          className="mt-3 inline-flex bg-[var(--cyan-neo)] px-5 py-3 font-display text-sm uppercase brutal-border-thick brutal-shadow-sm"
        >
          Solicitar proposta
        </Link>
      </div>
      {related.length > 0 && (
        <section className="mt-12">
          <p className="mb-4 font-mono text-xs uppercase tracking-widest text-muted-foreground">Notícias relacionadas</p>
          <div className="grid gap-4 sm:grid-cols-3">
            {related.map((item) => (
              <Link
                key={item.id}
                to="/blog/$slug"
                params={{ slug: item.slug }}
                className="brutal-border-thick bg-background p-3 brutal-hover"
              >
                <span className="font-mono text-[10px] uppercase text-muted-foreground">
                  {item.category_name ?? "Blog"} · {item.published_at?.slice(0, 10)}
                </span>
                <span className="mt-1 block font-display text-sm leading-tight hover:underline">{item.title}</span>
              </Link>
            ))}
          </div>
        </section>
      )}
    </article>
  );
}
