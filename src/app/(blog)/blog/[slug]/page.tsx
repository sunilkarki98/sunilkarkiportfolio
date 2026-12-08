import { getPostBySlug, getBlogSlugs, getAllPosts, hasPostTranslation } from "@/lib/mdx";
import { notFound } from "next/navigation";
import ArticleRenderer from "@/components/blog/ArticleRenderer";
import { Metadata } from "next";

const SITE_URL = "https://www.sunilkarki98.com.np";

// Support static generation
export async function generateStaticParams() {
  const slugs = getBlogSlugs('blog', 'en');
  return slugs.map((slug) => ({ slug }));
}

type PageProps = { params: Promise<{ slug: string }> };

// Dynamic metadata generation
export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const post = await getPostBySlug(slug, 'blog', 'en');
  if (!post || post.frontmatter.isPublished === false) return { title: "Post Not Found" };

  const hasNepali = hasPostTranslation(slug, 'blog', 'ne');
  const modifiedTime = post.frontmatter.updated || post.frontmatter.date;

  return {
    title: post.frontmatter.title,
    description: post.frontmatter.summary,
    keywords: post.frontmatter.tags,
    openGraph: {
      title: post.frontmatter.title,
      description: post.frontmatter.summary,
      type: "article",
      locale: "en_US",
      publishedTime: post.frontmatter.date,
      modifiedTime,
      authors: [post.frontmatter.author || "Sunil Karki"],
      tags: post.frontmatter.tags,
      url: `/blog/${slug}`,
      images: [
        {
          url: `/blog/${slug}/opengraph-image`,
          width: 1200,
          height: 630,
          alt: post.frontmatter.title,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: post.frontmatter.title,
      description: post.frontmatter.summary,
      images: [`/blog/${slug}/opengraph-image`],
    },
    alternates: {
      canonical: `/blog/${slug}`,
      ...(hasNepali
        ? {
            languages: {
              "en-US": `/blog/${slug}`,
              "ne-NP": `/ne/blog/${slug}`,
              "x-default": `/blog/${slug}`,
            },
          }
        : {}),
    },
  };
}

export default async function BlogPost({ params }: PageProps) {
  const { slug } = await params;
  const post = await getPostBySlug(slug, 'blog', 'en');

  if (!post || post.frontmatter.isPublished === false) {
    notFound();
  }

  const { frontmatter, content } = post;
  const hasNepali = hasPostTranslation(slug, 'blog', 'ne');
  const allPosts = await getAllPosts('blog', 'en');
  const relatedPosts = allPosts.filter((p) => p.slug !== slug).slice(0, 2);

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: frontmatter.title,
    description: frontmatter.summary,
    keywords: frontmatter.tags ? frontmatter.tags.join(", ") : undefined,
    articleSection: frontmatter.categories ? frontmatter.categories.join(", ") : undefined,
    inLanguage: "en",
    author: {
      "@type": "Person",
      name: frontmatter.author || "Sunil Karki",
      url: SITE_URL,
    },
    image: `${SITE_URL}/blog/${slug}/opengraph-image`,
    publisher: {
      "@type": "Organization",
      name: "Sunil Karki",
      logo: {
        "@type": "ImageObject",
        url: `${SITE_URL}/mylogo.webp`,
      },
    },
    datePublished: frontmatter.date,
    dateModified: frontmatter.updated || frontmatter.date,
    mainEntityOfPage: `${SITE_URL}/blog/${slug}`,
    url: `${SITE_URL}/blog/${slug}`,
  };

  let faqJsonLd = null;
  if (frontmatter.faq && Array.isArray(frontmatter.faq) && frontmatter.faq.length > 0) {
    faqJsonLd = {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: frontmatter.faq.map((item) => ({
        "@type": "Question",
        name: item.question,
        acceptedAnswer: {
          "@type": "Answer",
          text: item.answer,
        },
      })),
    };
  }

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      {faqJsonLd && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
        />
      )}
      <ArticleRenderer
        frontmatter={frontmatter}
        content={content}
        basePath="/blog"
        backText="Back to blog"
        slug={slug}
        hasTranslation={hasNepali}
        relatedPosts={relatedPosts}
      />
    </>
  );
}
