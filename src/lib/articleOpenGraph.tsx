import { ImageResponse } from "next/og";
import { notFound } from "next/navigation";
import { getPostBySlug } from "@/lib/mdx";

const articleOpenGraphSize = { width: 1200, height: 630 };

export async function createArticleOpenGraphImage(slug: string, language: "en" | "ne") {
  const post = await getPostBySlug(slug, "blog", language);
  if (!post || post.frontmatter.isPublished === false) notFound();

  const englishPost = language === "ne" ? await getPostBySlug(slug, "blog", "en") : null;
  const previewPost = englishPost || post;
  const title = previewPost.frontmatter.title;
  const path = `${language === "ne" ? "/ne" : ""}/blog/${slug}`;
  const titleSize = title.length > 80 ? 42 : title.length > 54 ? 50 : 62;

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: 68,
          background: "#090b10",
          color: "#f8fafc",
          fontFamily: "Arial",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
          <div style={{ width: 12, height: 12, borderRadius: 6, background: "#22c55e" }} />
          <div style={{ display: "flex", fontSize: 25, fontWeight: 700, letterSpacing: 2 }}>
            SUNIL KARKI
          </div>
          <div style={{ display: "flex", color: "#94a3b8", fontSize: 22 }}>
            AI AUTOMATION · ENGINEERING
          </div>
        </div>

        <div
          style={{
            display: "flex",
            maxHeight: 350,
            overflow: "hidden",
            fontSize: titleSize,
            fontWeight: 700,
            lineHeight: 1.13,
            letterSpacing: -1.2,
          }}
        >
          {title}
        </div>

        <div style={{ display: "flex", justifyContent: "space-between", color: "#94a3b8", fontSize: 20 }}>
          <div style={{ display: "flex", gap: 14 }}>
            {(previewPost.frontmatter.categories || []).slice(0, 2).join(" · ")}
          </div>
          <div style={{ display: "flex" }}>{`sunilkarki98.com.np${path}`}</div>
        </div>
      </div>
    ),
    articleOpenGraphSize
  );
}
