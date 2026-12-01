import { getAllPosts } from "@/lib/mdx";
import Link from "next/link";
import { FiArrowRight, FiClock, FiArrowLeft } from "react-icons/fi";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "लेख र गाइडहरू (नेपाली)",
  description:
    "Model Context Protocol (MCP), AI अटोमेसन, Agentic AI, AI SEO/GEO र आधुनिक सफ्टवेयर इन्जिनियरिङ सम्बन्धी व्यावहारिक नेपाली लेख तथा गाइडहरू।",
  openGraph: {
    title: "लेख र गाइडहरू (नेपाली) | Sunil Karki",
    description:
      "Model Context Protocol (MCP), AI अटोमेसन, Agentic AI, AI SEO/GEO र आधुनिक सफ्टवेयर इन्जिनियरिङ सम्बन्धी व्यावहारिक नेपाली लेख तथा गाइडहरू।",
    type: "website",
    locale: "ne_NP",
    url: "/ne/blog",
    images: [
      {
        url: "/og-image.jpg",
        width: 1024,
        height: 536,
        alt: "Sunil Karki - नेपाली लेख र गाइडहरू",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "लेख र गाइडहरू (नेपाली) | Sunil Karki",
    description:
      "Model Context Protocol (MCP), AI अटोमेसन, Agentic AI, AI SEO/GEO र आधुनिक सफ्टवेयर इन्जिनियरिङ सम्बन्धी व्यावहारिक नेपाली लेख तथा गाइडहरू।",
    images: ["/og-image.jpg"],
  },
  alternates: {
    canonical: "/ne/blog",
    languages: {
      "en-US": "/blog",
      "ne-NP": "/ne/blog",
      "x-default": "/blog",
    },
  },
};

export default async function NepaliBlogPage() {
  const posts = await getAllPosts("blog", "ne");

  return (
    <main lang="ne" className="min-h-screen bg-bg">
      <div className="max-w-[1400px] mx-auto section-padding-x pt-32 sm:pt-40 pb-16">
        <div className="flex flex-wrap items-center justify-between gap-4 mb-16">
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-xs text-text-secondary hover:text-text-primary transition-colors uppercase tracking-widest font-mono group"
          >
            <FiArrowLeft className="w-3.5 h-3.5 group-hover:-translate-x-1 transition-transform" />{" "}
            गृहपृष्ठमा फर्कनुहोस्
          </Link>
          <Link
            href="/blog"
            className="inline-flex items-center gap-2 text-xs text-text-secondary hover:text-text-primary transition-colors uppercase tracking-widest font-mono border border-border px-3 py-1.5"
          >
            Read in English (EN)
          </Link>
        </div>

        <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-16">
          <div>
            <span className="font-mono text-xs tracking-[0.2em] text-text-secondary uppercase mb-3 block">
              {"{"} नेपाली ब्लग {"}"}
            </span>
            <h1 className="font-heading font-bold text-text-primary text-5xl sm:text-6xl md:text-7xl tracking-tight leading-[1.05]">
              लेख र गाइडहरू।
            </h1>
          </div>
          <p className="text-text-primary/80 text-base font-normal max-w-sm leading-relaxed md:pb-2">
            AI अटोमेसन, व्यवसायिक ROI र आधुनिक वेब इन्जिनियरिङका व्यावहारिक नेपाली लेखहरू।
          </p>
        </div>

        <div className="w-full h-px bg-border mb-12" />

        {posts.length === 0 ? (
          <div className="py-24 text-center">
            <p className="text-text-secondary font-mono text-sm uppercase tracking-widest">
              अहिले कुनै लेख उपलब्ध छैन।
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-0">
            {posts.map((post, index) => (
              <Link
                key={post.slug}
                href={`/ne/blog/${post.slug}`}
                className="group bg-bg p-8 sm:p-10 flex flex-col justify-between hover:bg-surface/30 transition-colors duration-300 min-h-[280px] border border-border -mt-px -ml-px"
              >
                <div>
                  <div className="flex items-center justify-between mb-6">
                    <span className="font-mono text-xs tracking-widest text-text-secondary uppercase">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    {post.frontmatter.readingTime && (
                      <span className="flex items-center gap-1.5 font-mono text-xs text-text-secondary">
                        <FiClock className="w-3 h-3" />
                        {post.frontmatter.readingTime}
                      </span>
                    )}
                  </div>

                  <h2 className="font-heading font-bold text-text-primary text-lg sm:text-xl tracking-tight mb-3 group-hover:text-text-primary/80 transition-colors leading-snug">
                    {post.frontmatter.title}
                  </h2>

                  <p className="text-text-primary/80 text-base font-normal leading-relaxed line-clamp-3">
                    {post.frontmatter.summary}
                  </p>
                </div>

                <div className="flex items-center justify-between mt-8 pt-4 border-t border-border">
                  <span className="font-mono text-xs text-text-secondary">
                    {new Date(post.frontmatter.updated || post.frontmatter.date).toLocaleDateString("en-US", {
                      year: "numeric",
                      month: "short",
                      day: "numeric",
                    })}
                  </span>
                  <FiArrowRight className="w-4 h-4 text-text-secondary group-hover:text-text-primary group-hover:translate-x-1 transition-all duration-300" />
                </div>
              </Link>
            ))}
          </div>
        )}
      </div>
    </main>
  );
}
