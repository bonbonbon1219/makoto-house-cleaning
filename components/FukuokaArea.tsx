import Link from "next/link";
import { BreadcrumbJsonLd } from "@/components/BreadcrumbJsonLd";
import { LinkedText } from "@/components/LinkedText";
import { OptimizedImage } from "@/components/OptimizedImage";
import { ThumbCard, ThumbCardGrid } from "@/components/ThumbCard";
import { faqQuestion } from "@/lib/faq";
import { stripInlineLinks } from "@/lib/inlineLinks";
import { areaServiceLinks, destinationThumb, fukuokaAreaServed } from "@/lib/seoContent";
import { site } from "@/lib/site";
import { worksInFukuoka } from "@/lib/works";
import styles from "./RichPage.module.css";

const title = "福岡市のエアコン・ハウスクリーニング";

const requests = [
  {
    title: "カビ臭い、冷えが弱い",
    body: "使い始めにカビ臭い、以前より冷えが弱い、フィルターは掃除しているのにすぐ汚れる、という相談が多いです。分解して洗ったあとの内部は[エアコンクリーニングの施工事例](/works/aircon-cleaning)に写真を載せています。",
  },
  {
    title: "西区・早良区の戸建て",
    body: "リビングと寝室を同じ日にまとめる依頼が多いです。2〜3台になることもあります。",
  },
  {
    title: "博多区・中央区",
    body: "マンションの壁掛けと、店舗の天井埋め込みがあります。",
  },
  {
    title: "換気扇や浴室も同じ日",
    body: "キッチンの換気扇や浴室を、エアコンと同じ日に頼むこともあります。換気扇を外して洗った仕上がりは[レンジフード・キッチンの施工事例](/works/range-hood)で見られます。",
  },
] as const;

const wards = [
  {
    id: "higashi",
    title: "東区",
    body: "香椎・箱崎・和白など、ファミリー世帯の戸建て・マンションが多いエリアです。壁掛けエアコンの複数台（2台目7,000円）や、レンジフードと浴室を同じ日にまとめる依頼がよくあります。敷地内駐車の可否が分かると日程を出しやすいです。",
  },
  {
    id: "hakata",
    title: "博多区",
    body: "マンション・単身〜共働き世帯のエアコン・水回りに加え、店舗・オフィスの業務用天井埋め込みや、賃貸退去後の空室清掃のご相談も多いエリアです。路上駐車が難しい場所では、近隣のコインパーキング利用可否を事前に確認します。",
  },
  {
    id: "chuo",
    title: "中央区",
    body: "天神・薬院・大濠周辺など、集合住宅と店舗が混在するエリアです。壁掛けのほか業務用エアコン、退去後の空室清掃の依頼があります。共用部のルールと駐車場所を事前に確認しておくと当日が早いです。",
  },
  {
    id: "minami",
    title: "南区",
    body: "住宅街を中心に、戸建て・マンションのファミリー世帯からの依頼が多いエリアです。リビングと寝室の壁掛け2〜3台や、キッチン換気扇と浴室のセット依頼が目立ちます。敷地内に止められるかが分かると調整しやすくなります。",
  },
  {
    id: "nishi",
    title: "西区",
    body: "戸建てでエアコン複数台をまとめる相談が多いエリアです。お掃除機能の有無と台数が分かると見積もりが早く、レンジフードや浴室との同日作業にも対応します。糸島市側への移動も含め、希望日を複数いただけると助かります。",
  },
  {
    id: "jonan",
    title: "城南区",
    body: "住宅地が多く、壁掛けエアコンの複数台や水回りセットの依頼が中心です。集合住宅では共用部ルールと室外機まわりの作業スペースを確認します。那珂川市拠点から比較的伺いやすいエリアのひとつです。",
  },
  {
    id: "sawara",
    title: "早良区",
    body: "戸建てでの2〜3台まとめや、レンジフード＋浴室の同日依頼が多いエリアです。台数・お掃除機能の有無・駐車可否が分かると、料金目安と日程を早くご案内できます。壁掛け以外との組み合わせは2件以上で2,000円引きです。",
  },
] as const;

const prices = [
  {
    title: "壁掛けエアコン 8,800円",
    body: "通常タイプ、税込。同じ日の2台目から1台7,000円です。2台なら15,800円です。",
  },
  {
    title: "お掃除機能付き 16,500円〜",
    body: "税込。リモコンの「内部クリーン」だけでは分かりません。型番か本体の写真を送ってください。",
  },
  {
    title: "天井埋め込み 22,000円〜",
    body: "業務用、税込。店舗での依頼もあります。",
  },
  {
    title: "セット割 2,000円",
    body: "浴室やレンジフードなど、壁掛け以外と一緒で2件以上のときです。何件でも2,000円まで。壁掛けだけの複数台には付きません。",
  },
  {
    title: "レンジフード 9,900円〜",
    body: "換気扇の分解洗浄、単品、税込。エアコンと同じ日に受けられます。",
  },
  {
    title: "キッチン全体 16,500円〜",
    body: "税込。換気扇の分解洗浄が含まれます。",
  },
  {
    title: "浴室 13,200円〜",
    body: "税込。エアコンと同じ訪問で受けられます。詳しくは浴室クリーニングのページへ。",
  },
  {
    title: "トイレ 5,500円〜",
    body: "税込。詳しくはトイレクリーニングのページへ。",
  },
] as const;

const steps = [
  "養生をします。",
  "分解します。",
  "高圧洗浄します。",
  "組み立てます。",
  "試運転まで見て終わります。",
] as const;

const bookingNotes = [
  {
    title: "分かると早いこと",
    body: "区名と町名、台数、お掃除機能の有無、敷地内に止められるか、希望日です。",
  },
  {
    title: "埋まりやすい時期",
    body: "2月から3月、6月から8月はスタッフ4名の予定が埋まりやすいので、分かった時点で連絡してください。",
  },
  {
    title: "支払い",
    body: "現金または振込です。",
  },
  {
    title: "キャンセル",
    body: "作業当日の無断キャンセルだけ、予約金額の100％です。事前の連絡によるキャンセルは無料です。",
  },
] as const;

const faqs = [
  {
    q: "博多区のマンションでも頼めますか？",
    a: "博多区をはじめ福岡市7区のマンションへ伺っています。来客用駐車場の有無や、エレベーター・共用部の養生ルールを予約時にお知らせいただけると段取りが組みやすいです。敷地内に止められない場合は近くのコインパーキングを利用します。",
  },
  {
    q: "お掃除機能付きかどうか自分で分かりますか？",
    a: "リモコンの「内部クリーン」表示だけでは判断できない機種が多いため、室内機の底面や側面にある型番シール、または本体とリモコンの写真を予約時かお問い合わせフォームから送っていただければこちらで確認します。見分け方の目安は[お掃除機能付きエアコンのコラム](/column/osouji-aircon-cleaning-needed)にもまとめています。",
  },
  {
    q: "2台頼むといくらですか？",
    a: "通常の壁掛けエアコン2台なら、1台目8,800円＋2台目7,000円で合計15,800円（税込）です。3台目以降も1台7,000円になります。お掃除機能付き（16,500円〜）と混在する場合の合計目安は、かんたん自動見積で確認できます。",
  },
  {
    q: "換気扇も同じ日に洗えますか？",
    a: "同じ日にまとめて作業できます。レンジフード・換気扇分解洗浄は単品9,900円〜、コンロやシンクも含むキッチン全体は16,500円〜（税込）です。浴室やトイレなど壁掛けエアコン以外のメニューと2件以上組み合わせると2,000円引きになります。",
  },
  {
    q: "追加料金はいつ分かりますか？",
    a: "高所設置や特殊な機種などで基本料金から変わる場合は、作業を始める前に金額と理由を説明してから進めます。事前の説明なく勝手に追加請求することはありません。型番や設置場所の写真を先に送っていただけると、当日までの確認が早いです。",
  },
] as const;

export function FukuokaArea() {
  const fukuokaWorks = worksInFukuoka();

  const faqLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((item) => ({
      "@type": "Question",
      name: faqQuestion(item.q),
      acceptedAnswer: { "@type": "Answer", text: stripInlineLinks(item.a) },
    })),
  };

  const serviceLd = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: title,
    serviceType: "エアコン・ハウスクリーニング",
    url: "https://makoto-hk.com/areas/fukuoka",
    provider: {
      "@type": "LocalBusiness",
      name: site.brandJa,
      telephone: site.phone,
      email: site.email,
      url: "https://makoto-hk.com",
    },
    areaServed: fukuokaAreaServed(),
  };

  return (
    <>
      <BreadcrumbJsonLd
        items={[
          { name: "ホーム", path: "/" },
          { name: "対応エリア", path: "/areas" },
          { name: title },
        ]}
      />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceLd) }} />

      <article className={styles.page}>
        <div className="container">
          <nav className={styles.crumbs} aria-label="パンくずリスト">
            <ol>
              <li>
                <Link href="/">ホーム</Link>
              </li>
              <li>
                <Link href="/areas">対応エリア</Link>
              </li>
              <li>
                <span>{title}</span>
              </li>
            </ol>
          </nav>

          <header className={styles.hero}>
            <p className={styles.kicker}>福岡市7区対応</p>
            <h1>{title}</h1>
            <p className={styles.catch}>壁掛けは1台8,800円、2台目から7,000円です（税込）。</p>
            <p className={styles.lead}>
              福岡市の東区・博多区・中央区・南区・城南区・早良区・西区へ、エアコンの洗浄とハウスクリーニングで伺います。
            </p>
            <ul className={styles.points}>
              <li>福岡市7区</li>
              <li>壁掛け 8,800円</li>
              <li>2台目から 7,000円</li>
              <li>セット割は 2,000円まで</li>
            </ul>
            <div className={styles.actions}>
              <Link href="/booking" className="btn btn-primary">
                オンライン予約
              </Link>
              <a href={`tel:${site.phoneTel}`} className="btn btn-outline">
                電話 {site.phone}
              </a>
            </div>
            <p className={styles.phoneNote}>{site.phoneNote}</p>
            <nav aria-label="福岡市7区へジャンプ">
              <ul className={styles.jumpNav}>
                {wards.map((item) => (
                  <li key={item.id}>
                    <a href={`#${item.id}`}>{item.title}</a>
                  </li>
                ))}
              </ul>
            </nav>
            <figure className={styles.figure}>
              <div className={styles.frame}>
                <OptimizedImage
                  src="/areas/fukuoka-living.webp"
                  alt="白い壁掛けエアコンのある、明るいリビング（イメージ）"
                  fill
                  eager
                  sizes="(max-width: 1180px) 100vw, 1180px"
                  className={styles.photo}
                />
              </div>
              <figcaption className={styles.caption}>イメージ</figcaption>
            </figure>
          </header>

          <section className={`${styles.section} content-headings`} aria-labelledby="request-title">
            <h2 id="request-title">福岡市で多い依頼</h2>
            <div className={styles.cards}>
              {requests.map((item) => (
                <section key={item.title} className={styles.card}>
                  <h3>{item.title}</h3>
                  <p>
                    <LinkedText text={item.body} currentPath="/areas/fukuoka" />
                  </p>
                </section>
              ))}
            </div>
          </section>

          <section className={`${styles.section} content-headings`} aria-labelledby="ward-title">
            <h2 id="ward-title">福岡市7区のご案内</h2>
            <p className={styles.intro}>
              区ごとの傾向です。集合住宅では共用部のルールと室外機まわりに入れるかを、どの区でも確認します。
            </p>
            <div className={styles.cards}>
              {wards.map((item) => (
                <section key={item.id} id={item.id} className={styles.wardBlock}>
                  <h3>{item.title}</h3>
                  <p>{item.body}</p>
                  <ul className={styles.wardLinks}>
                    <li>
                      <Link href="/services/aircon-cleaning">エアコンクリーニング</Link>
                    </li>
                    <li>
                      <Link href="/services/bathroom-cleaning">浴室クリーニング</Link>
                    </li>
                    <li>
                      <Link href="/services/toilet-cleaning">トイレクリーニング</Link>
                    </li>
                    <li>
                      <Link href="/services/range-hood">レンジフード分解洗浄</Link>
                    </li>
                    <li>
                      <Link href="/booking">オンライン予約</Link>
                    </li>
                  </ul>
                </section>
              ))}
            </div>
          </section>

          <section className={`${styles.section} content-headings`} aria-labelledby="price-title">
            <h2 id="price-title">料金の見方</h2>
            <p className={styles.intro}>
              水回りも、同じ訪問で受けられます。室外機洗浄はメニューにしていません。汚れや機種で金額が変わるときは、作業前に説明します。
            </p>
            <figure className={styles.figure}>
              <div className={styles.frame}>
                <OptimizedImage
                  src="/areas/fukuoka-hood.webp"
                  alt="深緑のキッチンと、コンロ上のレンジフード（イメージ）"
                  fill
                  sizes="(max-width: 1180px) 100vw, 1180px"
                  className={styles.photo}
                />
              </div>
              <figcaption className={styles.caption}>イメージ</figcaption>
            </figure>
            <div className={styles.cards}>
              {prices.map((item) => (
                <section key={item.title} className={styles.card}>
                  <h3>{item.title}</h3>
                  <p>{item.body}</p>
                </section>
              ))}
            </div>
            <p className={styles.intro}>
              単価と組み合わせの合計は
              <Link href="/#pricing">料金・かんたん自動見積</Link>
              、浴室単体の内容は
              <Link href="/services/bathroom-cleaning">福岡市の浴室クリーニング料金・作業範囲</Link>
              、トイレ単体は
              <Link href="/services/toilet-cleaning">福岡市のトイレクリーニング料金・作業範囲</Link>
              、作業後の写真は
              <Link href="/works">施工事例</Link>
              で確認できます。
            </p>
          </section>

          <section className={`${styles.section} content-headings`} aria-labelledby="flow-title">
            <h2 id="flow-title">当日の流れ</h2>
            <p className={styles.intro}>
              壁掛け1台でおよそ60〜90分、お掃除機能付きはそれより長くなります。
            </p>
            <div className={styles.flow}>
              <ol className={styles.steps}>
                {steps.map((step) => (
                  <li key={step}>{step}</li>
                ))}
              </ol>
              <figure className={styles.figure}>
                <div className={`${styles.frame} ${styles.frameTall}`}>
                  <OptimizedImage
                    src="/areas/fukuoka-care.webp"
                    alt="壁掛けエアコンのある和室（イメージ）"
                    fill
                    sizes="(max-width: 800px) 100vw, 480px"
                    className={styles.photo}
                  />
                </div>
                <figcaption className={styles.caption}>イメージ</figcaption>
              </figure>
            </div>
          </section>

          <section className={`${styles.section} content-headings`} aria-labelledby="booking-title">
            <h2 id="booking-title">予約のときにあると助かるもの</h2>
            <div className={styles.cards}>
              {bookingNotes.map((item) => (
                <section key={item.title} className={styles.card}>
                  <h3>{item.title}</h3>
                  <p>{item.body}</p>
                </section>
              ))}
            </div>
          </section>

          <section className={`${styles.section} content-headings`} aria-labelledby="faq-title">
            <h2 id="faq-title" className="head-quiet">よくある質問</h2>
            <div className={styles.faqs}>
              {faqs.map((item) => {
                const q = faqQuestion(item.q);
                return (
                  <section key={q}>
                    <h3>{q}</h3>
                    <p>
                      <LinkedText text={item.a} currentPath="/areas/fukuoka" />
                    </p>
                  </section>
                );
              })}
            </div>
          </section>

          <section className={`${styles.section} content-headings`} aria-labelledby="works-title">
            <h2 id="works-title" className="head-guide">福岡市内の施工事例</h2>
            {fukuokaWorks.length > 0 ? (
              <>
                <p className={styles.intro}>
                  福岡市周辺で行った作業後の写真です（個人を特定できる住所は載せていません）。
                </p>
                <ThumbCardGrid>
                  {fukuokaWorks.map((item) => (
                    <ThumbCard
                      key={item.slug}
                      href={`/works/${item.slug}`}
                      title={item.shortTitle}
                      excerpt={`${item.areaLabel} · ${item.serviceLabel}`}
                      image={item.image}
                      sizes="(max-width: 720px) 100vw, 40vw"
                      quality={90}
                    />
                  ))}
                </ThumbCardGrid>
                <p className={styles.intro}>
                  <Link href="/works">施工事例一覧をすべて見る</Link>
                </p>
              </>
            ) : (
              <p className={styles.intro}>福岡市内の施工事例は順次追加中です。サービス詳細とオンライン予約もご利用ください。</p>
            )}
          </section>

          <section className={`${styles.section} content-headings`} aria-labelledby="menu-title">
            <h2 id="menu-title" className="head-guide">このエリアでよく依頼されるメニュー</h2>
            <ThumbCardGrid>
              {areaServiceLinks("福岡市").map((item) => {
                const thumb = destinationThumb(item.href);
                if (!thumb) return null;
                return (
                  <ThumbCard
                    key={item.href}
                    href={item.href}
                    title={item.label}
                    excerpt={thumb.excerpt}
                    image={thumb.image}
                  />
                );
              })}
            </ThumbCardGrid>
            <ul className={`${styles.menus} link-list`}>
              <li>
                <Link href="/areas">対応エリア一覧</Link>
              </li>
            </ul>
          </section>

          <section className={`${styles.section} content-headings`} aria-labelledby="contact-title">
            <h2 id="contact-title" className="head-quiet">予約・お問い合わせ</h2>
            <p className={styles.intro}>
              希望日の空きはオンライン予約で確認できます。内容の相談はお問い合わせ、電話、メールでも受けています。
            </p>
            <div className={styles.actions}>
              <Link href="/booking" className="btn btn-primary">
                オンライン予約
              </Link>
              <Link href="/#contact" className="btn btn-outline">
                お問い合わせ
              </Link>
            </div>
            <p className={styles.phoneNote}>
              <a href={`tel:${site.phoneTel}`}>{site.phone}</a>
              {" · "}
              <a href={`mailto:${site.email}`}>{site.email}</a>
            </p>
            <p className={styles.phoneNote}>{site.hours}</p>
          </section>
        </div>
      </article>
    </>
  );
}
