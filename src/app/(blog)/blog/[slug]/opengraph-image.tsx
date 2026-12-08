import { createArticleOpenGraphImage } from "@/lib/articleOpenGraph";

export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function OpenGraphImage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  return createArticleOpenGraphImage(slug, "en");
}
