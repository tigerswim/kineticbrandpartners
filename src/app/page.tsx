import "@/app/site.css";
import Image from "next/image";
import Link from "next/link";
import { preload } from "react-dom";
import CalendlyButton from "@/components/CalendlyButton";
import Contact from "@/components/site/Contact";
import HeroLoop from "@/components/site/HeroLoop";
import Nav from "@/components/site/Nav";

export default function Home() {
  // The hero loop's poster is the largest thing on the first screen.
  preload("/videos/hero-loop-poster.webp", { as: "image", fetchPriority: "high" });

  return (
    <div className="site">
      <Nav active="/" />
      <main>
        <header className="hero wrap">
          <h1>
            Your brand story is getting <span className="slip">lost</span> on
            the way to the customer.
          </h1>
          <div className="hero-foot">
            <p className="lede">
              I help small and mid-tier consumer brands sharpen their
              positioning and carry it through to launches, content and sales.
            </p>
            <div className="hero-act">
              <CalendlyButton className="btn">Book a 30-minute call</CalendlyButton>
              <p className="soft">
                Tell me where the story breaks down. If I&rsquo;m not the right
                fit, I&rsquo;ll say so.
              </p>
            </div>
          </div>
        </header>

        <HeroLoop />

        <section className="section wrap problem">
          <div>
            <h2>Most brands know what they stand for. Few have it written down.</h2>
            <p className="lede">
              So merchandising, creative and sales each tell their own version.
            </p>
            <p>
              I get it on paper, then carry it through product marketing,
              launches and content until what the customer sees is what you
              meant. You work with me directly.
            </p>
          </div>
          <figure className="portrait">
            <Image
              src="/images/DJH-CGPT-Sketch.webp"
              alt="Illustrated portrait of Dan Hoeller"
              width={533}
              height={800}
            />
            <figcaption>Dan Hoeller, Principal</figcaption>
          </figure>
        </section>

        <section className="gap" aria-label="An example of closing the gap">
          <div className="wrap">
            <dl>
              <div>
                <dt>What the category sold</dt>
                <dd>A 4-step fertilizer program.</dd>
              </div>
              <div>
                <dt>What Millennial homeowners heard</dt>
                <dd>Too complicated.</dd>
              </div>
              <div>
                <dt>What we launched</dt>
                <dd>Once&nbsp;a&nbsp;season. Done.</dd>
              </div>
            </dl>
            <p>
              That became Pennington Full Season, and it won distribution at
              Walmart. <Link href="/work#fullseason">See how it came together</Link>
            </p>
          </div>
        </section>

        <section className="section wrap fit">
          <h2>People usually call when</h2>
          <div>
            <ul>
              <li>The portfolio got more complicated.</li>
              <li>Growth has stalled.</li>
              <li>The launch calendar outgrew the process that used to handle it.</li>
            </ul>
            <p>
              I work with small and mid-tier B2C and B2B2C companies: big
              enough to have real complexity, lean enough that the brand
              foundation was never formalized. I take on a few clients at a time, mostly by referral.
            </p>
          </div>
        </section>

        <section className="services wrap" id="services">
          <h2>Four ways I can help</h2>
          <div className="rows">
            <div>
              <h3>Brand strategy and positioning</h3>
              <p>
                What you stand for, who it&rsquo;s for and why you over the
                competition, written down with a sharp point of view.
              </p>
            </div>
            <div>
              <h3>Product marketing and go-to-market</h3>
              <p>
                The function that carries the positioning into merchandising,
                creative and sales, with briefs and a launch rhythm people
                actually follow.
              </p>
            </div>
            <div>
              <h3>Messaging and content systems</h3>
              <p>
                Messaging frameworks and product guides that keep every team
                on the same story, well past launch day.
              </p>
            </div>
            <div>
              <h3>AI enablement</h3>
              <p>
                Where AI speeds a marketing team up, and where it makes the work worse. I learned the difference by building with it, so the advice comes with the failures attached.
              </p>
            </div>
          </div>
        </section>

        <section className="picks wrap" id="work">
          <h2>We made an ad to get banned.</h2>
          <p>
            It worked. This is from my time at Central Garden &amp; Pet, and the thinking scales down nicely. The Von Miller budget is optional.
          </p>
          <div className="pick-grid">
            <article>
              <Link href="/work#ftt" aria-label="Read the FlipTheTurf case">
                <picture>
                  <source srcSet="/videos/FTT-banned-ad-poster.webp 640w, /videos/FTT-banned-ad-poster-1280.webp 1280w" sizes="(max-width: 760px) 92vw, 46vw" type="image/webp" />
                  <Image
                    src="/videos/FTT-banned-ad-poster.jpg"
                    alt="Von Miller at a microphone in the banned Pennington ad"
                    width={1920}
                    height={1080}
                  />
                </picture>
              </Link>
              <h3>
                <Link href="/work#ftt">#FlipTheTurf</Link>
              </h3>
              <p>
                Pennington grass seed took on artificial turf: 3.95 billion
                media impressions, more than 31,000 petition signatures and two
                Clio Sports Awards.
              </p>
            </article>
            <article>
              <Link href="/work#fullseason" aria-label="Read the Pennington Full Season case">
                <picture>
                  <source srcSet="/images/pennington-lineup-800.webp 800w, /images/pennington-lineup.webp 1280w" sizes="(max-width: 760px) 92vw, 46vw" type="image/webp" />
                  <Image
                    src="/images/pennington-lineup.webp"
                    alt="The Pennington product lineup on a lawn"
                    width={1280}
                    height={840}
                  />
                </picture>
              </Link>
              <h3>
                <Link href="/work#fullseason">Pennington Full Season</Link>
              </h3>
              <p>
                One application instead of four. The brand grew 8.2%, four
                times the category rate.
              </p>
            </article>
          </div>
        </section>

        <section className="career" id="experience">
          <div className="wrap">
            <h2>Where I learned this</h2>
            <div className="rows">
              <div>
                <h3>Ashley Furniture Industries</h3>
                <p>
                  Building the product marketing function from scratch at the
                  world&rsquo;s largest home furnishings manufacturer.
                </p>
              </div>
              <div>
                <h3>Central Garden &amp; Pet</h3>
                <p>
                  Brand marketing for a multi-brand portfolio inside a $1.5B
                  lawn and garden segment.
                </p>
              </div>
              <div>
                <h3>Johnson &amp; Johnson</h3>
                <p>
                  Brand management across consumer and medical device brands,
                  with P&amp;L ownership and campaigns that grew revenue and
                  share.
                </p>
              </div>
              <div>
                <h3>Manhattan Associates</h3>
                <p>
                  Supply chain software implementations for Fortune 500 clients
                  across the US and in the UK.
                </p>
              </div>
            </div>
          </div>
        </section>

        <Contact title="Where does your story break down?" />
      </main>
    </div>
  );
}
