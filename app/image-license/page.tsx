import type { Metadata } from "next";
import Link from "next/link";
import { LegalPage } from "@/components/LegalPage";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "画像の利用について",
  description: `${site.brandJa}のサイト掲載写真の著作権・クレジット・二次利用のお問い合わせについて。`,
  alternates: { canonical: "/image-license" },
  openGraph: {
    title: `画像の利用について｜${site.brandJa}`,
    description: "施工事例などの掲載写真の著作権と、利用・転載のご相談窓口です。",
    type: "article",
  },
};

export default function ImageLicensePage() {
  const year = new Date().getFullYear();

  return (
    <LegalPage
      title="画像の利用について"
      description="当店サイトに掲載している写真の著作権と、利用・転載についての案内です。"
      crumbs={[
        { href: "/", label: "ホーム" },
        { label: "画像の利用について" },
      ]}
    >
      <h2>著作権</h2>
      <p>
        本サイト（makoto-hk.com）に掲載している写真・画像の著作権は、特記なき限り
        {site.brandFull}（以下「当店」）に帰属します。著作権表示の例：© {year} {site.brandFull}
      </p>
      <p>クレジット表記が必要な場合は、「{site.brandFull}」または「{site.brandJa}」と記載してください。</p>

      <h2>利用条件</h2>
      <p>
        個人の閲覧・参考のための利用を超えて、写真を複製・改変・転載・再配布・商用利用する場合は、事前に当店の許可が必要です。許可なく利用することはお控えください。
      </p>
      <p>
        施工事例の写真は作業実績の説明用です。お客様や物件が特定できる情報は掲載していません。掲載内容の無断での二次利用もご遠慮ください。
      </p>

      <h2 id="inquiry" className="head-quiet">利用・転載のご相談</h2>
      <p>
        画像の利用許諾や転載をご希望の場合は、利用目的・媒体・掲載範囲を添えてお問い合わせください。内容を確認のうえご案内します。
      </p>
      <p>
        <Link href="/#contact">お問い合わせフォーム</Link>
        {" · "}
        <a href={`mailto:${site.email}`}>{site.email}</a>
        {" · "}
        <a href={`tel:${site.phoneTel}`}>{site.phone}</a>
        <span>（{site.phoneNote}）</span>
      </p>
      <p>
        事業者情報は
        <Link href="/about">会社概要</Link>
        をご覧ください。
      </p>
    </LegalPage>
  );
}
