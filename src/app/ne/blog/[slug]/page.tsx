import { getPostBySlug, getBlogSlugs, getAllPosts, hasPostTranslation } from "@/lib/mdx";
import { notFound } from "next/navigation";
import ArticleRenderer from "@/components/blog/ArticleRenderer";
import { Metadata } from "next";

const SITE_URL = "https://www.sunilkarki98.com.np";

// Support static generation
export async function generateStaticParams() {
  const slugs = getBlogSlugs('blog', 'ne');
  return slugs.map((slug) => ({ slug }));
}

type PageProps = { params: Promise<{ slug: string }> };

// Dynamic metadata generation
export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const post = await getPostBySlug(slug, 'blog', 'ne');
  if (!post || post.frontmatter.isPublished === false) return { title: "Post Not Found" };

  const hasEnglish = hasPostTranslation(slug, 'blog', 'en');
  const modifiedTime = post.frontmatter.updated || post.frontmatter.date;

  return {
    title: post.frontmatter.title,
    description: post.frontmatter.summary,
    keywords: post.frontmatter.tags,
    openGraph: {
      title: post.frontmatter.title,
      description: post.frontmatter.summary,
      type: "article",
      locale: "ne_NP",
      publishedTime: post.frontmatter.date,
      modifiedTime,
      authors: [post.frontmatter.author || "Sunil Karki"],
      tags: post.frontmatter.tags,
      url: `/ne/blog/${slug}`,
      images: [
        {
          url: `/ne/blog/${slug}/opengraph-image`,
          width: 1200,
          height: 630,
          alt: `English title card for ${post.frontmatter.title}`,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: post.frontmatter.title,
      description: post.frontmatter.summary,
      images: [`/ne/blog/${slug}/opengraph-image`],
    },
    alternates: {
      canonical: `/ne/blog/${slug}`,
      ...(hasEnglish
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
  const post = await getPostBySlug(slug, 'blog', 'ne');

  if (!post || post.frontmatter.isPublished === false) {
    notFound();
  }

  const { frontmatter, content } = post;
  const hasEnglish = hasPostTranslation(slug, 'blog', 'en');
  const allPosts = await getAllPosts('blog', 'ne');
  const relatedPosts = allPosts.filter((p) => p.slug !== slug).slice(0, 2);

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: frontmatter.title,
    description: frontmatter.summary,
    keywords: frontmatter.tags ? frontmatter.tags.join(", ") : undefined,
    articleSection: frontmatter.categories ? frontmatter.categories.join(", ") : undefined,
    inLanguage: "ne",
    author: {
      "@type": "Person",
      name: frontmatter.author || "Sunil Karki",
      url: SITE_URL,
    },
    image: `${SITE_URL}/ne/blog/${slug}/opengraph-image`,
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
    mainEntityOfPage: `${SITE_URL}/ne/blog/${slug}`,
    url: `${SITE_URL}/ne/blog/${slug}`,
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
        basePath="/ne/blog"
        backText="ब्लगमा फर्कनुहोस्"
        slug={slug}
        hasTranslation={hasEnglish}
        relatedPosts={relatedPosts}
      />
    </>
  );
}
