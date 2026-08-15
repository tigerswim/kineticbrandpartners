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
            make sure the product story that makes its way to the
            customer is the one they meant to tell.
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
                Most brands don&apos;t have a strategy problem.{" "}
                <span className="em">They have a translation problem.</span>
              </p>
              <p className="body" data-reveal style={{ marginTop: "1.6rem" }}>
                This is a hands-on practice led by me, Dan Hoeller. What I get
                hired to do is close the gap between the intention of the brand
                and what a customer actually sees.
              </p>
              <p className="body" data-reveal>
                That usually starts with the brand foundation, and it runs
                through product marketing and GTM planning, content built to
                scale, and knowing where AI genuinely helps a marketing team.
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
            Four ways to close the gap, starting with{" "}
            <b>what the brand actually stands for.</b>
          </h2>
          <div className="cards cards--services">
            <TiltCard className="pcard--lead">
              <div className="num">01</div>
              <h3>Brand Strategy &amp; Positioning</h3>
              <p>
                What you stand for and who it&apos;s for, defined with a sharp
                point of view that is differentiated from the competition.
                Everything below this depends on getting it right; most of the
                translation problems I see start here.
              </p>
            </TiltCard>
            <TiltCard>
              <div className="num">02</div>
              <h3>Product Marketing &amp; GTM</h3>
              <p>
                The function that carries the positioning into merchandising,
                creative, and sales, with briefs and a launch rhythm people
                actually follow.
              </p>
            </TiltCard>
            <TiltCard>
              <div className="num">03</div>
              <h3>Messaging &amp; Content Systems</h3>
              <p>
                Messaging frameworks and product guides as a steady source of truth
                between teams, instead of drifting soon after launch.
              </p>
            </TiltCard>
            <TiltCard className="pcard--wide">
              <div className="num">04</div>
              <h3>AI Enablement</h3>
              <p>
                Where AI genuinely speeds a marketing team up, and where it
                can easily make the work worse. I learned the difference by
                building with it rather than sitting through vendor decks, so
                the advice comes with the failures attached.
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
                Brands where the gap has started to cost something.
              </h2>
              <p className="body" data-reveal>
                Small and mid-tier B2B2C and B2C companies; big enough to have
                real complexity, lean enough that the brand foundation was never
                formalized. Usually something specific brings it to a
                head: the portfolio got more complicated, growth has stalled, or the
                launch calendar outgrew the process that used to handle it.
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
            Some of what this approach has produced.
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
            <span className="idx">05 /</span> Where I Learned This
          </div>
          <h2 className="sec-title" data-reveal>
            Twenty-five years of closing this gap.
          </h2>
          <div className="cred">
            <div className="cred-item" data-reveal data-delay="1">
              <div
                className="cred-mark cred-mark--tall"
                style={{
                  WebkitMaskImage: "url(/logos/ashley-logo.svg)",
                  maskImage: "url(/logos/ashley-logo.svg)",
                }}
                role="img"
                aria-label="Ashley Furniture Industries"
              />
              <div className="cred-role">Product Marketing</div>
              <p className="cred-desc">
                Building the product marketing function from scratch at the
                world&apos;s largest home furnishings manufacturer.
              </p>
            </div>
            <div className="cred-item" data-reveal data-delay="2">
              <div
                className="cred-mark"
                style={{
                  WebkitMaskImage: "url(/logos/central-garden-pet.svg)",
                  maskImage: "url(/logos/central-garden-pet.svg)",
                }}
                role="img"
                aria-label="Central Garden &amp; Pet"
              />
              <div className="cred-role">Brand Marketing</div>
              <p className="cred-desc">
                Multi-brand portfolio inside a $1.5B lawn and garden consumer
                segment.
              </p>
            </div>
            <div className="cred-item" data-reveal data-delay="3">
              <div
                className="cred-mark"
                style={{
                  WebkitMaskImage: "url(/logos/johnson-and-johnson.svg)",
                  maskImage: "url(/logos/johnson-and-johnson.svg)",
                }}
                role="img"
                aria-label="Johnson &amp; Johnson"
              />
              <div className="cred-role">Brand Management</div>
              <p className="cred-desc">
                Consumer and Medical Device brands, P&amp;L ownership, campaigns
                that grew revenue and share.
              </p>
            </div>
            <div className="cred-item" data-reveal data-delay="4">
              <div
                className="cred-mark"
                style={{
                  WebkitMaskImage: "url(/logos/manhattan-associates.svg)",
                  maskImage: "url(/logos/manhattan-associates.svg)",
                }}
                role="img"
                aria-label="Manhattan Associates"
              />
              <div className="cred-role">Enterprise Technology</div>
              <p className="cred-desc">
                Supply chain software implementations at Fortune 500 clients across the US and in the UK.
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
