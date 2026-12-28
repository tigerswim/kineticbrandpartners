import "@/app/site.css";
import Image from "next/image";
import Link from "next/link";
import Contact from "@/components/site/Contact";
import Nav from "@/components/site/Nav";

export const metadata = {
  alternates: { canonical: "/about" },
  title: "About Dan Hoeller | Kinetic Brand Partners",
  description:
    "Dan Hoeller leads Kinetic Brand Partners and serves as VP, Product Marketing at Ashley Furniture Industries. Brand and product marketing strategy for consumer brands.",
};

const APPS = [
  {
    name: "RacePrep",
    href: "https://raceprep.kineticbrandpartners.com/",
    text: "A triathlon training app, built to scratch my own itch for better visibility into swim, bike and run training than Strava gave me.",
  },
  {
    name: "Network Builder",
    href: "https://job-tracker.kineticbrandpartners.com/",
    text: "A personal CRM that pulls LinkedIn, email and calendar into one place, so you can see how a relationship has actually gone instead of guessing when you last talked.",
  },
  {
    name: "SaaS Metrics Calculator",
    href: "https://saas-metrics-calculator.netlify.app/",
    text: "A dashboard for the key SaaS metrics that shows how they respond when your assumptions change.",
  },
];

export default function AboutPage() {
  return (
    <div className="site">
      <Nav active="/about" />
      <main>
        <header className="page-head wrap">
          <h1>I get brand stories to the customer in one piece.</h1>
        </header>

        <section className="pair top wrap">
          <div>
            <p className="lede">
              I&rsquo;m Dan Hoeller. I&rsquo;ve managed brands at Johnson &amp;
              Johnson, run brand marketing for a lawn and garden portfolio at
              Central Garden &amp; Pet, and I&rsquo;m now building the product
              marketing function at Ashley Furniture Industries.
            </p>
            <p>
              Kinetic Brand Partners is where I bring that to smaller consumer
              brands. I take on a few engagements at a time, and you work with
              me directly. We start with what the brand stands for, get it
              written down, and carry it through to what your customer
              actually sees.
            </p>
            <p>
              You can see <Link href="/work">some of the work</Link>, or keep
              scrolling for the swimming, the kids and the doodles.
            </p>
          </div>
          <figure>
            <Image
              src="/images/DJH-CGPT-Sketch.webp"
              alt="Illustrated portrait of Dan Hoeller"
              width={533}
              height={800}
              style={{ aspectRatio: "4/5", objectFit: "cover", objectPosition: "50% 25%" }}
            />
          </figure>
        </section>

        <section className="apps wrap">
          <h2>I learned AI by building with it</h2>
          <p>
            I skipped the certifications. Without writing code, I&rsquo;ve
            developed this website and the projects below by asking questions,
            making changes and fixing plenty of mistakes. What I got out of it
            is a decent nose for where the AI hype holds up and where it
            doesn&rsquo;t.
          </p>
          <div className="rows">
            {APPS.map((a) => (
              <div key={a.name}>
                <h3>
                  <a href={a.href} target="_blank" rel="noopener noreferrer">
                    {a.name}
                  </a>
                </h3>
                <p>{a.text}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="pair flip wrap">
          <figure>
            <Image
              src="/images/Clemson-swimming-sketch.webp"
              alt="Illustration of Dan swimming breaststroke"
              width={533}
              height={800}
            />
          </figure>
          <div>
            <h2>It started in a pool</h2>
            <p>
              I got on a summer swim team around age 6 and never really got out
              of the water. I wasn&rsquo;t recruited out of high school, so I
              walked on at Clemson and earned my spot. I lettered, and four
              years later was a co-captain.
            </p>
            <p>
              I still believe determined kids usually beat talented ones, as long as they keep showing up. It&rsquo;s how I train and how I work.
            </p>
          </div>
        </section>

        <section className="pair wrap">
          <div>
            <h2>Then everything else</h2>
            <p>
              My brother and college buddies were racing triathlons and having a
              blast, and FOMO is a hell of a motivator. There&rsquo;s nothing
              like a Half or Full Ironman on the calendar to focus your
              training. Road and mountain biking filled in the gaps.
            </p>
          </div>
          <figure>
            <Image
              src="/images/Ironman-sketch.webp"
              alt="Illustration of Dan on a triathlon bike"
              width={533}
              height={800}
            />
          </figure>
        </section>

        <section className="pair flip wrap">
          <figure>
            <Image
              src="/images/family-sketch.webp"
              alt="Illustration of the Hoeller family"
              width={800}
              height={533}
            />
          </figure>
          <div>
            <h2>The home team</h2>
            <p>
              My amazing wife and I wrangle three knuckleheads every day.
              It&rsquo;s been a joy to watch them grow, and we still can&rsquo;t
              believe the oldest is now at the University of Tennessee. Not
              pictured: a mini goldendoodle and a sheepadoodle. With only dudes
              and doodles in the house, my wife is a saint.
            </p>
          </div>
        </section>

        <Contact title="Tell me about your brand." />
      </main>
    </div>
  );
}
