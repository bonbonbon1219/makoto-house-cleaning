import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { RichPage } from "@/components/RichPage";
import { getServicePage, servicePages } from "@/lib/seoContent";
import { site } from "@/lib/site";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return servicePages.map((page) => ({ slug: page.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const page = getServicePage(slug);
  if (!page) return {};

  const image = page.illustration;
  const ogImage = image
    ? { url: image.src, width: image.width, height: image.height, alt: image.alt }
    : { url: "/brand/makoto-logo.png", width: 512, height: 512, alt: site.brandFull };

  return {
    title: page.title,
    description: page.description,
    alternates: { canonical: `/services/${page.slug}` },
    openGraph: {
      title: page.title,
      description: page.description,
      type: "article",
      images: [ogImage],
    },
    twitter: {
      card: image ? "summary_large_image" : "summary",
      title: page.title,
      description: page.description,
      images: [image ? image.src : "/brand/makoto-logo.png"],
    },
  };
}

export default async function ServiceDetailPage({ params }: Props) {
  const { slug } = await params;
  const page = getServicePage(slug);
  if (!page) notFound();

  return <RichPage page={page} parent={{ href: "/services", label: "サービス一覧" }} kicker="サービス" />;
}
