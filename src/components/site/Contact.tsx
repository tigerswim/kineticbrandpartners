import CalendlyButton from "@/components/CalendlyButton";

const EMAIL = "letstalk@kineticbrandpartners.com";

export default function Contact({ title }: { title: string }) {
  return (
    <>
      <section className="contact" id="contact">
        <div className="wrap">
          <h2>{title}</h2>
          <div className="contact-row">
            <CalendlyButton className="btn">Book a 30-minute call</CalendlyButton>
            <p>
              Or write to <a href={`mailto:${EMAIL}`}>{EMAIL}</a>
            </p>
          </div>
        </div>
      </section>
      <footer className="foot">
        <div className="wrap">
          <span>© 2026 Kinetic Brand Partners</span>
          <span>Atlanta, Georgia</span>
          <a href="https://linkedin.com/in/danhoeller">Dan on LinkedIn</a>
        </div>
      </footer>
    </>
  );
}
