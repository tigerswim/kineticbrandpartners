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
          <SpringHeadline lead="Outside the" emphasis="day job." />
          <p className="body" style={{ marginTop: "2rem" }}>The work is on the rest of this site. This page is the other part: a house full of boys and dogs, a long athletic habit that started in a swimming pool, and a stubborn preference for learning things by building them.</p>
        </header>

        <section className="chapter container" id="family">
          <div className="ch-tag"><span className="idx">01 /</span> What Matters Most</div>
          <div className="split rev">
            <div>
              <h2 className="sec-title" data-reveal>The home team.</h2>
              <p className="body" data-reveal>Along with my amazing wife, we wrangle three knuckleheads every day. It&apos;s been a joy to watch them grow; we still can&apos;t believe the oldest is now at the University of Tennessee. Not pictured: our two dogs, a mini goldendoodle and a sheepadoodle. With only dudes and doodles in the house, my wife is a saint.</p>
            </div>
            <FramedImage src="/images/family-sketch.webp" alt="Family sketch" width={800} height={533} ratio="3/2" className="frame--wide" />
          </div>
        </section>

        <section className="chapter container" id="building">
          <div className="ch-tag"><span className="idx">02 /</span> Learning AI by Building</div>
          <h2 className="sec-title" data-reveal>I didn&apos;t take the course. <b>I built the thing.</b></h2>
          <p className="body" data-reveal>Instead of certifications, I chose to learn AI by building. Without writing code, I&apos;ve developed this website and the projects below by asking questions, making changes, fixing plenty of mistakes.</p>
          <p className="body" data-reveal>What I got out of it is a decent nose for where the AI hype holds up and where it doesn&apos;t, which turns out to be hard to fake. Every one of these started as something I actually wanted to exist.</p>
          <div className="badges" data-reveal>
            <span>Claude Code</span><span>GitHub</span><span>Netlify</span><span>Supabase</span><span>Cloudflare</span><span>Google OAuth</span><span>n8n</span><span>Zapier</span><span>APIs</span>
          </div>
          <div className="cards cards-3">
            <TiltCard><h3>RacePrep</h3><p>A triathlon training app built to scratch my own itch for better visibility into swim, bike, and run training beyond Strava.</p><div className="stack"><span>Next.js</span><span>Supabase</span><span>TypeScript</span></div><a className="link" href="https://raceprep.kineticbrandpartners.com/" target="_blank" rel="noopener noreferrer">View Live &uarr;</a></TiltCard>
            <TiltCard><h3>Network Builder</h3><p>A personal CRM that pulls LinkedIn, email, and calendar into one place, so you can see how a relationship has actually gone instead of guessing when you last talked.</p><div className="stack"><span>Next.js</span><span>Supabase</span><span>OAuth</span><span>n8n</span></div><a className="link" href="https://job-tracker.kineticbrandpartners.com/" target="_blank" rel="noopener noreferrer">View Live &uarr;</a></TiltCard>
            <TiltCard><h3>SaaS Metrics Calculator</h3><p>A dashboard for measuring key SaaS KPIs and seeing how they respond to assumptions. Shows leaders what actually matters.</p><div className="stack"><span>Next.js</span><span>TypeScript</span><span>Netlify</span></div><a className="link" href="https://saas-metrics-calculator.netlify.app/" target="_blank" rel="noopener noreferrer">View Live &uarr;</a></TiltCard>
          </div>
        </section>

        <section className="chapter container" id="athletics">
          <div className="ch-tag"><span className="idx">03 /</span> The Athletic Journey</div>
          <div className="split" style={{ marginBottom: "3.5rem" }}>
            <FramedImage src="/images/Clemson-swimming-sketch.webp" alt="Collegiate swimming" width={533} height={800} ratio="2/3" />
            <div>
              <h2 className="sec-title" data-reveal>It started in a pool.</h2>
              <p className="body" data-reveal>I got on a summer swim team around age 6 and never really got out of the water. I wasn&apos;t recruited out of high school, so I walked on at Clemson, which meant putting in the work and earning my spot. I earned a letter, and four years later was a co-captain.</p>
              <p className="body" data-reveal>That taught me the thing I still believe: the kids with determination usually beat the kids with natural talent, as long as they keep showing up. Long horizon, daily reps, no shortcuts. It&apos;s how I train and it&apos;s how I work.</p>
            </div>
          </div>
          <div className="split rev">
            <div>
              <h2 className="sec-title" data-reveal>Then everything else.</h2>
              <p className="body" data-reveal>My brother and college buddies were racing triathlons and having a blast; FOMO is a hell of a motivator. There&apos;s nothing like a Half or Full Ironman on the calendar to focus your training. Road and mountain biking filled in the gaps.</p>
            </div>
            <FramedImage src="/images/Ironman-sketch.webp" alt="Ironman" width={533} height={800} ratio="2/3" />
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
