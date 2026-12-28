import "@/app/site.css";
import Image from "next/image";
import Contact from "@/components/site/Contact";
import Nav from "@/components/site/Nav";
import VideoFrame from "@/components/site/VideoFrame";

export const metadata = {
  alternates: { canonical: "/work" },
  title: "Work | Kinetic Brand Partners",
  description:
    "Selected brand and product marketing work by Dan Hoeller: Clio-winning creative, insight-led product innovation, and what a smaller brand can borrow from each.",
};

function Outcome({ results, borrow }: { results: [string, string][]; borrow: string }) {
  return (
    <div className="outcome">
      <dl>
        {results.map(([value, label]) => (
          <div key={label}>
            <dt>{value}</dt>
            <dd>{label}</dd>
          </div>
        ))}
      </dl>
      <aside className="borrow">
        <h3>What a smaller brand can borrow</h3>
        <p>{borrow}</p>
      </aside>
    </div>
  );
}

export default function WorkPage() {
  return (
    <div className="site">
      <Nav active="/work" />
      <main>
        <header className="page-head wrap">
          <h1>Big-brand work, and what a smaller brand can take from it.</h1>
          <p className="lede">
            These campaigns and products come from my in-house roles at Central
            Garden &amp; Pet and Johnson &amp; Johnson. The budgets were bigger
            than yours. The problems probably weren&rsquo;t.
          </p>
        </header>

        <section className="case wrap" id="ftt">
          <h2>#FlipTheTurf</h2>
          <p className="case-meta">
            Pennington Grass Seed, in-house at Central Garden &amp; Pet
          </p>
          <div className="story">
            <div>
              <h3>The challenge</h3>
              <p>
                Grass seed is the ultimate low-involvement purchase; nobody talks about it. But players, fans and the NFLPA were all talking about injuries on artificial turf. Pennington needed a way into that conversation.
              </p>
            </div>
            <div>
              <h3>The approach</h3>
              <p>
                Partner with NFL star Von Miller on an anti-turf ad designed to
                get banned, then turn the ban into free media and
                a grassroots movement.
              </p>
            </div>
          </div>
          <div className="media">
            <VideoFrame src="/videos/FTT-banned-ad.mp4" poster="/videos/FTT-banned-ad-poster-1280.webp" label="The banned ad" />
            <VideoFrame src="/videos/FTT-summary-video.mp4" poster="/videos/FTT-summary-video-poster-1280.webp" label="Campaign summary" />
            <figure className="full">
              <picture>
                <source srcSet="/images/flip-the-turf-summary-900.webp 900w, /images/flip-the-turf-summary-1200.webp 1200w, /images/flip-the-turf-summary.webp 1800w" sizes="(max-width: 1400px) 92vw, 1312px" type="image/webp" />
                <Image
                  src="/images/flip-the-turf-summary.webp"
                  alt="Campaign board for The Banned Ad: 3.95 billion media impressions, 31,256 petition signatures, and the Buffalo Bills switching to natural grass"
                  width={1800}
                  height={1277}
                />
              </picture>
            </figure>
          </div>
          <Outcome
            results={[
              ["3.95B", "media impressions"],
              ["31K+", "petition signatures"],
              ["2", "Clio Sports Awards"],
            ]}
            borrow="Pick a fight your product has every right to be in. Grass seed had real standing to argue about turf, and the argument earned the media."
          />
        </section>

        <section className="case wrap" id="fullseason">
          <h2>Full Season</h2>
          <p className="case-meta">
            Pennington Fertilizer, in-house at Central Garden &amp; Pet
          </p>
          <div className="story">
            <div>
              <h3>The insight</h3>
              <p>
                Millennial homeowners didn&rsquo;t understand the traditional
                4-step fertilizer program, and didn&rsquo;t want to commit to it.
                The complexity was keeping them from buying.
              </p>
            </div>
            <div>
              <h3>The approach</h3>
              <p>
                Define and develop a fertilizer you apply once a season. I led
                cross-functional development and go-to-market, and we won
                distribution at Walmart.
              </p>
            </div>
          </div>
          <div className="media">
            <VideoFrame src="/videos/GFANA_Hero30_MP4.mp4" poster="/videos/GFANA_Hero30_MP4-poster-1280.webp" label="Brand campaign, 30 seconds" />
            <VideoFrame src="/videos/GFANA_FERT15.mp4" poster="/videos/GFANA_FERT15-poster-1280.webp" label="Full Season, 15 seconds" />
          </div>
          <Outcome
            results={[
              ["8.2%", "brand growth, at 4× the category rate"],
              ["#1", "in Millennial appeal vs. competition (Walmart data)"],
              ["Multi-SKU", "platform expansion that followed"],
            ]}
            borrow="Find the step your customers skip. Taking work off their plate can be a stronger claim than adding a feature."
          />
        </section>

        <section className="case wrap" id="jnj">
          <h2>Johnson&rsquo;s Baby</h2>
          <p className="case-meta">
            Baby Care, in-house at Johnson &amp; Johnson
          </p>
          <div className="story">
            <div>
              <h3>The challenge</h3>
              <p>
                Baby-care products all start to look alike on the shelf. Johnson&rsquo;s Baby needed to remind moms why they loved it.
              </p>
            </div>
            <div>
              <h3>The approach</h3>
              <p>
                Build reach with &ldquo;Thanks, Mom,&rdquo; an Olympic campaign
                where athletes thanked their mothers. Debbie Phelps{" "}
                <em>asked</em> to be in it. Then reinforce the bond between
                mother and baby through print and digital.
              </p>
            </div>
          </div>
          <div className="ads">
            <VideoFrame src="/videos/Thanks-Mom-Cullen.2.mp4#t=4" poster="/videos/Thanks-Mom-Cullen-poster.jpg" label="Thanks, Mom: Cullen Jones" ratio="352/240" />
            <VideoFrame src="/videos/Thanks-Mom-Debbie.mp4" poster="/videos/Thanks-Mom-Debbie-poster.jpg" label="Thanks, Mom: Debbie Phelps" ratio="352/240" />
            <figure className="print">
              <Image src="/images/Gold-shampoo.webp" alt="Johnson's Baby Shampoo print ad: Her eyes will feel the difference" width={400} height={534} />
              <figcaption>Baby Shampoo print</figcaption>
            </figure>
            <figure className="print">
              <Image src="/images/Pink-lotion.webp" alt="Johnson's Baby Lotion print ad: Smooth and soft, just like mommy" width={510} height={661} />
              <figcaption>Baby Lotion print</figcaption>
            </figure>
          </div>
          <Outcome
            results={[
              ["$400MM", "portfolio P&L"],
              ["9.8%", "sales growth"],
              ["290MM", "impressions"],
            ]}
            borrow="When the products on the shelf look alike, the feeling is the difference. Choose one your product honestly belongs in, and stay with it."
          />
        </section>

        <Contact title="What could your brand borrow?" />
      </main>
    </div>
  );
}
