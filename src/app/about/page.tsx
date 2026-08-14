import "@/app/kinetic.css";
import CalendlyButton from "@/components/CalendlyButton";
import ScrollReveal from "@/components/ScrollReveal";
import KineticNav from "@/components/kinetic/KineticNav";
import KineticFooter from "@/components/kinetic/KineticFooter";
import ParticleField from "@/components/kinetic/ParticleField";
import SpringHeadline from "@/components/kinetic/SpringHeadline";
import TiltCard from "@/components/kinetic/TiltCard";
import FramedImage from "@/components/kinetic/FramedImage";

export const metadata = {
  title: "About · Dan Hoeller | Kinetic Brand Partners",
  description:
    "Dan Hoeller leads Kinetic Brand Partners and serves as VP, Product Marketing at Ashley Furniture Industries. Brand and product marketing strategy for consumer brands.",
};

export default function AboutPage() {
  return (
    <div className="kinetic">
      <div className="grain" aria-hidden />
      <div id="kscrim" aria-hidden />
      <ParticleField scope="hero" />
      <ScrollReveal />
      <KineticNav active="/about" />

      <main>
        <header className="hero container" style={{ minHeight: "62vh", display: "flex", flexDirection: "column", justifyContent: "center", paddingTop: "8rem", paddingBottom: "3rem", position: "relative", zIndex: 3 }}>
          <div className="eyebrow">About · Dan Hoeller</div>
          <SpringHeadline lead="The person behind the" emphasis="practice." />
          <p className="body" style={{ marginTop: "2rem" }}>Twenty-five years of building brands and the teams behind them. Also: a family, a long athletic habit, and a stubborn preference for learning things by building them.</p>
        </header>

        <section className="chapter container" id="professional">
          <div className="ch-tag"><span className="idx">01 /</span> The Day Job</div>
          <h2 className="sec-title" data-reveal>Building a product marketing function <b>from zero.</b></h2>
          <p className="body" data-reveal>I&apos;m VP, Product Marketing at <strong>Ashley Furniture Industries</strong>, the world&apos;s largest manufacturer of home furnishings. The mandate is to build the function from scratch: hire the team, set the standards that connect merchandising and design to creative and marketing, and own the product content everyone else works off of.</p>
          <p className="body" data-reveal>The consumer insights roadmap sits with us too, which means the research that shapes positioning and the positioning itself finally live under one roof.</p>
          <p className="body" data-reveal>Before Ashley I spent eleven years at <strong>Central Garden &amp; Pet</strong> as SVP Marketing, running a 25-person organization across a multi-brand portfolio in the $1.5B Garden segment. Before that, seven years at <strong>Johnson &amp; Johnson</strong> in brand management, on both the Consumer and Medical Device sides.</p>
          <p className="body" data-reveal>I started out in enterprise technology at <strong>Manhattan Associates</strong>. That&apos;s where I learned how complicated businesses actually run underneath the marketing, which turns out to be most of the job.</p>
          <p className="body" data-reveal>Kinetic Brand Partners is where that experience goes to work for a small number of outside clients; selective engagements, mostly by referral.</p>
        </section>

        <section className="chapter container" id="operating">
          <div className="ch-tag"><span className="idx">02 /</span> How I Operate</div>
          <h2 className="sec-title" data-reveal>Endurance as an operating system.</h2>
          <p className="body" data-reveal>Long horizon, daily reps, no shortcuts. That&apos;s how I train, and it&apos;s how I run a marketing org. The work that compounds rarely looks impressive on any given day, which is exactly why most teams abandon it early.</p>
          <p className="body" data-reveal>I lead like a player-coach. I know what the work actually takes, and I&apos;d rather be in the room doing it than reviewing it from a distance.</p>
        </section>

        <section className="chapter container" id="family">
          <div className="ch-tag"><span className="idx">03 /</span> What Matters Most</div>
          <div className="split rev">
            <div>
              <h2 className="sec-title" data-reveal>The home team.</h2>
              <p className="body" data-reveal>Along with my amazing wife, we wrangle three knuckleheads every day. It&apos;s been a joy to watch them grow; we still can&apos;t believe the oldest will be in college soon. Not pictured: our two dogs, a mini goldendoodle and a sheepadoodle. With only dudes and doodles in the house, my wife is a saint.</p>
            </div>
            <FramedImage src="/images/family-sketch.webp" alt="Family sketch" width={800} height={533} ratio="3/2" className="frame--wide" />
          </div>
        </section>

        <section className="chapter container" id="building">
          <div className="ch-tag"><span className="idx">04 /</span> Learning AI by Building</div>
          <h2 className="sec-title" data-reveal>I didn&apos;t take the course. <b>I built the thing.</b></h2>
          <p className="body" data-reveal>Instead of certifications, I chose to learn AI by building. Without writing code, I&apos;ve developed this website and the projects below: asking questions, making changes, fixing plenty of mistakes.</p>
          <p className="body" data-reveal>What I got out of it is a decent nose for where the AI hype holds up and where it doesn&apos;t. That&apos;s the part I bring to enablement work with marketing teams.</p>
          <div className="badges" data-reveal>
            <span>Claude Code</span><span>GitHub</span><span>Netlify</span><span>Supabase</span><span>Cloudflare</span><span>Google OAuth</span><span>n8n</span><span>Zapier</span><span>APIs</span>
          </div>
          <div className="cards cards-3">
            <TiltCard><h3>RacePrep</h3><p>A triathlon training app built to scratch my own itch for better visibility into swim, bike, and run training beyond Strava.</p><div className="stack"><span>Next.js</span><span>Supabase</span><span>TypeScript</span></div><a className="link" href="https://raceprep.kineticbrandpartners.com/" target="_blank" rel="noopener noreferrer">View Live &uarr;</a></TiltCard>
            <TiltCard><h3>Relationship Tracker</h3><p>A personal CRM that pulls LinkedIn, email, and calendar into one place, so you can see how your interactions with someone have gone over time.</p><div className="stack"><span>Next.js</span><span>Supabase</span><span>OAuth</span><span>n8n</span></div><a className="link" href="https://job-tracker.kineticbrandpartners.com/" target="_blank" rel="noopener noreferrer">View Live &uarr;</a></TiltCard>
            <TiltCard><h3>SaaS Metrics Calculator</h3><p>A dashboard for measuring key SaaS KPIs and seeing how they respond to assumptions. Shows leaders what actually matters.</p><div className="stack"><span>Next.js</span><span>TypeScript</span><span>Netlify</span></div><a className="link" href="https://saas-metrics-calculator.netlify.app/" target="_blank" rel="noopener noreferrer">View Live &uarr;</a></TiltCard>
          </div>
        </section>

        <section className="chapter container" id="athletics">
          <div className="ch-tag"><span className="idx">05 /</span> The Athletic Journey</div>
          <p className="body" data-reveal style={{ marginBottom: "3rem" }}>Four-year collegiate swim letterman, co-captain, and Ironman finisher. Swimming came first and the endurance sports followed; I&apos;ve never really stopped.</p>
          <div className="split rev" style={{ marginBottom: "3.5rem" }}>
            <div>
              <h2 className="sec-title" data-reveal>Triathlon.</h2>
              <p className="body" data-reveal>My brother and college buddies were racing and having a blast; FOMO is a hell of a motivator. There&apos;s nothing like a Half or Full Ironman on the calendar to focus your training.</p>
            </div>
            <FramedImage src="/images/Ironman-sketch.webp" alt="Ironman" width={533} height={800} ratio="2/3" />
          </div>
          <div className="split">
            <FramedImage src="/images/Clemson-swimming-sketch.webp" alt="Collegiate swimming" width={533} height={800} ratio="2/3" />
            <div>
              <h2 className="sec-title" data-reveal>Collegiate swimming.</h2>
              <p className="body" data-reveal>I started on a summer swim team around age 6 and never got out of the pool. I learned first-hand that the kids with determination often beat those with natural talent; that&apos;s the only way I made it as far as I did. The sport gave me lifelong friends, a strong work ethic, and a love for the water.</p>
            </div>
          </div>
        </section>

        <section className="contact" id="contact">
          <div className="halo" aria-hidden />
          <div className="container">
            <SpringHeadline as="h2" lead="Let's" emphasis="connect." />
            <div className="contact-cta">
              <CalendlyButton className="btn">Start a conversation <span>&rarr;</span></CalendlyButton>
              <a className="btn-ghost" href="mailto:letstalk@kineticbrandpartners.com">letstalk@kineticbrandpartners.com</a>
            </div>
          </div>
        </section>
      </main>

      <KineticFooter />
    </div>
  );
}
