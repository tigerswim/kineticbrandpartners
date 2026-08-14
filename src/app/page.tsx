import "@/app/kinetic.css";
import CalendlyButton from "@/components/CalendlyButton";
import ScrollReveal from "@/components/ScrollReveal";
import KineticNav from "@/components/kinetic/KineticNav";
import KineticFooter from "@/components/kinetic/KineticFooter";
import ParticleField from "@/components/kinetic/ParticleField";
import SpringHeadline from "@/components/kinetic/SpringHeadline";
import TiltCard from "@/components/kinetic/TiltCard";
import FramedImage from "@/components/kinetic/FramedImage";
import CountUp from "@/components/kinetic/CountUp";

export default function Home() {
  return (
    <div className="kinetic">
      <div className="grain" aria-hidden />
      <div id="kscrim" aria-hidden />
      <ParticleField scope="page" />
      <ScrollReveal />
      <KineticNav active="/" />

      <main>
        <header
          className="hero container"
          style={{
            minHeight: "100vh",
            display: "flex",
            flexDirection: "column",
            justifyContent: "center",
            paddingTop: "6rem",
            position: "relative",
            zIndex: 3,
          }}
        >
          <span className="eyebrow">
            Brand &amp; Product Marketing Strategy · Atlanta, GA
          </span>
          <SpringHeadline lead="Marketing in" emphasis="motion." />
          <p className="body" style={{ marginTop: "2rem" }}>
            Kinetic Brand Partners helps small and mid-tier consumer brands
            get clear on what they stand for, then build the product marketing
            muscle to say it the same way every time.
          </p>
          <div
            style={{
              display: "flex",
              gap: "1.4rem",
              alignItems: "center",
              marginTop: "2.4rem",
              flexWrap: "wrap",
            }}
          >
            <CalendlyButton className="btn">
              Start a conversation <span>&rarr;</span>
            </CalendlyButton>
            <a className="btn-ghost" href="/work">
              See the work
            </a>
            <a
              className="btn-ghost"
              href="mailto:letstalk@kineticbrandpartners.com"
            >
              letstalk@kineticbrandpartners.com
            </a>
          </div>
        </header>

        <section
          className="chapter container"
          id="practice"
          style={{ overflow: "hidden" }}
        >
          <div className="portrait-grid">
            <div className="portrait-inner">
              <div className="ch-tag">
                <span className="idx">01 /</span> The Practice
              </div>
              <p className="ch-quote" data-reveal>
                Good positioning is the thing your team reaches for when they
                have to make a call without you in the room;{" "}
                <span className="em">that&apos;s the whole test.</span>
              </p>
              <p className="body" data-reveal style={{ marginTop: "1.6rem" }}>
                Kinetic Brand Partners is a hands-on practice led by Dan
                Hoeller. Most brands I meet don&apos;t have a strategy problem;
                they have a translation problem. The product intent is clear at
                the top, and somewhere between merchandising, creative, and the
                shelf it goes soft.
              </p>
              <p className="body" data-reveal>
                Closing that gap is what I get hired for, and it happens in the
                room with your team rather than in a deck handed over at the
                end.
              </p>
            </div>
            <FramedImage
              src="/images/DJH-CGPT-Sketch.webp"
              alt="Dan Hoeller"
              width={533}
              height={800}
              ratio="2/3"
              parallax
              className="portrait-frame"
            />
          </div>
        </section>

        <section className="chapter container" id="services">
          <div className="ch-tag">
            <span className="idx">02 /</span> What We Do
          </div>
          <h2 className="sec-title" data-reveal>
            Four services that all come back to the same thing:{" "}
            <b>keeping the product story intact</b> from the first brief to the
            last touchpoint.
          </h2>
          <div className="cards cards--services">
            <TiltCard className="pcard--lead">
              <div className="num">01</div>
              <h3>Product Marketing &amp; GTM</h3>
              <p>
                Standing up the function that connects merchandising and
                product to creative and sales, with briefs and a launch rhythm
                people actually follow. This is the work I&apos;m doing right
                now at Ashley, at the largest scale it comes in.
              </p>
            </TiltCard>
            <TiltCard>
              <div className="num">02</div>
              <h3>Brand Strategy &amp; Positioning</h3>
              <p>
                What you stand for and who it&apos;s for, defined sharply
                enough that your team can act on it without checking first.
              </p>
            </TiltCard>
            <TiltCard>
              <div className="num">03</div>
              <h3>Messaging &amp; Content Systems</h3>
              <p>
                Messaging frameworks and product guides built to stay
                current, so they don&apos;t go stale a quarter after launch.
              </p>
            </TiltCard>
            <TiltCard>
              <div className="num">04</div>
              <h3>AI Enablement</h3>
              <p>
                Where AI genuinely speeds a marketing team up, and where it
                quietly makes the work worse. Learned by building, not from
                vendor decks.
              </p>
            </TiltCard>
          </div>
        </section>

        <section className="chapter container" id="fit">
          <div>
            <div>
              <div className="ch-tag">
                <span className="idx">03 /</span> Who This Is For
              </div>
              <h2 className="sec-title" data-reveal>
                Brands that have outgrown their positioning.
              </h2>
              <p className="body" data-reveal>
                Small and mid-tier B2B2C and B2C companies; big enough to
                have real complexity, lean enough that nobody owns product
                marketing yet. Usually something specific sets it off: the
                portfolio got wider, or the launch calendar outgrew the process
                that used to handle it.
              </p>
              <p className="body" data-reveal>
                Engagements are selective and mostly come by referral. If
                there&apos;s a fit you&apos;ll know quickly, and if there
                isn&apos;t, I&apos;ll tell you that just as quickly. Worth a
                conversation?
              </p>
            </div>
          </div>
        </section>

        <section className="chapter container" id="impact">
          <div className="ch-tag">
            <span className="idx">04 /</span> The Impact
          </div>
          <h2 className="sec-title" data-reveal>
            Some of what it has produced.
          </h2>
          <div className="res-grid">
            <div data-reveal="scale" data-delay="1">
              <CountUp value={3.95} suffix="B" />
              <div className="res-lbl">
                Media impressions: #FlipTheTurf, 2&times; Clio winner
              </div>
            </div>
            <div data-reveal="scale" data-delay="2">
              <CountUp value={8.2} suffix="%" />
              <div className="res-lbl">
                Brand growth at 4&times; the category rate
              </div>
            </div>
            <div data-reveal="scale" data-delay="3">
              <CountUp plain="+25%" />
              <div className="res-lbl">
                Marketing efficiency via MMM &amp; attribution
              </div>
            </div>
          </div>
        </section>

        <section className="chapter container" id="exp">
          <div className="ch-tag">
            <span className="idx">05 /</span> Where This Was Built
          </div>
          <div className="exp-item" data-reveal data-delay="1">
            <span className="exp-yr">2026 &mdash; Present</span>
            <div>
              <div className="exp-co">Ashley Furniture Industries</div>
              <div className="exp-role">VP, Product Marketing</div>
              <p className="exp-desc">
                Building the product marketing function from the ground up at
                the world&apos;s largest home furnishings manufacturer: the
                team, the standards, and the product content that everyone from
                merchandising to creative works off of.
              </p>
            </div>
          </div>
          <div className="exp-item" data-reveal data-delay="2">
            <span className="exp-yr">2013 &mdash; 2024</span>
            <div>
              <div className="exp-co">Central Garden &amp; Pet</div>
              <div className="exp-role">SVP Marketing · 11 years</div>
              <p className="exp-desc">
                Led marketing for the $1.5B Garden segment. Built and managed a
                25-person team across brand development and marketing plans for
                a multi-brand portfolio.
              </p>
            </div>
          </div>
          <div className="exp-item" data-reveal data-delay="3">
            <span className="exp-yr">2006 &mdash; 2013</span>
            <div>
              <div className="exp-co">Johnson &amp; Johnson</div>
              <div className="exp-role">Brand Management · 7 years</div>
              <p className="exp-desc">
                Consumer and Medical Device divisions. Multiple brands, $80MM+
                portfolio responsibility, award-winning campaigns.
              </p>
            </div>
          </div>
          <div className="exp-item exp-item--last" data-reveal data-delay="4">
            <span className="exp-yr">1999 &mdash; 2004</span>
            <div>
              <div className="exp-co">Manhattan Associates</div>
              <div className="exp-role">Enterprise Tech · 5 years</div>
              <p className="exp-desc">
                Supply chain software implementations for Fortune 500 clients.
                Built a foundation in technology, complex B2B sales cycles, and
                operational excellence.
              </p>
            </div>
          </div>
        </section>

        <section className="contact" id="contact">
          <div className="halo" aria-hidden />
          <div className="container">
            <SpringHeadline
              as="h2"
              lead="Let's set things"
              emphasis="in motion."
            />
            <div className="contact-cta">
              <CalendlyButton className="btn">
                Start a conversation <span>&rarr;</span>
              </CalendlyButton>
              <a
                className="btn-ghost"
                href="mailto:letstalk@kineticbrandpartners.com"
              >
                letstalk@kineticbrandpartners.com
              </a>
            </div>
          </div>
        </section>
      </main>

      <KineticFooter />
    </div>
  );
}
