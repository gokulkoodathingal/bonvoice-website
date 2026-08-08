import { ContactForm } from "@/components/ContactForm";

const features = [
  {
    title: "AI-Powered Cloud Telephony",
    description:
      "Intelligent call routing, predictive dialers, and smart self-service for connected customer experiences.",
  },
  {
    title: "Unified Communications",
    description:
      "Voice, IVR, call center, and CRM integrations in one platform without siloed processes.",
  },
  {
    title: "Built for Scale",
    description:
      "From startups to enterprises — flexible plans that grow with your business across India and beyond.",
  },
];

export default function Home() {
  return (
    <div className="flex flex-col flex-1">
      <header className="border-b border-slate-800 bg-slate-950/80 backdrop-blur">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
          <div className="flex items-center gap-2">
            <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-sky-500 font-bold text-slate-950">
              B
            </div>
            <span className="text-xl font-semibold tracking-tight">Bonvoice</span>
          </div>
          <nav className="hidden items-center gap-8 text-sm text-slate-300 md:flex">
            <a href="#features" className="hover:text-white">
              Solutions
            </a>
            <a href="#contact" className="hover:text-white">
              Contact
            </a>
            <a
              href="tel:+919072279999"
              className="rounded-full bg-sky-500 px-4 py-2 font-medium text-slate-950 hover:bg-sky-400"
            >
              +91-907 227 9999
            </a>
          </nav>
        </div>
      </header>

      <main className="flex-1">
        <section className="relative overflow-hidden px-6 py-24">
          <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-sky-900/40 via-slate-950 to-slate-950" />
          <div className="relative mx-auto max-w-6xl">
            <p className="mb-4 text-sm font-medium uppercase tracking-widest text-sky-400">
              India&apos;s #1 Cloud Telephony Platform
            </p>
            <h1
              className="max-w-3xl text-4xl font-bold leading-tight tracking-tight sm:text-5xl lg:text-6xl"
              data-testid="hero-heading"
            >
              Connect better.{" "}
              <span className="text-sky-400">Grow faster.</span>
            </h1>
            <p className="mt-6 max-w-2xl text-lg text-slate-300">
              The all-in-one AI platform for connected customer experiences.
              Cloud telephony, IVR, call center solutions, and unified
              communications — built for businesses of every size.
            </p>
            <div className="mt-10 flex flex-wrap gap-4">
              <a
                href="#contact"
                className="rounded-full bg-sky-500 px-8 py-3 font-semibold text-slate-950 transition hover:bg-sky-400"
              >
                Start Free Trial
              </a>
              <a
                href="#features"
                className="rounded-full border border-slate-700 px-8 py-3 font-semibold text-white transition hover:border-slate-500"
              >
                Explore Solutions
              </a>
            </div>
          </div>
        </section>

        <section id="features" className="border-t border-slate-800 px-6 py-20">
          <div className="mx-auto max-w-6xl">
            <h2 className="text-3xl font-bold">Why Bonvoice?</h2>
            <p className="mt-3 max-w-2xl text-slate-400">
              Trusted by businesses across India for reliable, scalable
              communication infrastructure.
            </p>
            <div className="mt-12 grid gap-6 md:grid-cols-3">
              {features.map((feature) => (
                <article
                  key={feature.title}
                  className="rounded-2xl border border-slate-800 bg-slate-900/50 p-6"
                >
                  <h3 className="text-lg font-semibold text-sky-300">
                    {feature.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-400">
                    {feature.description}
                  </p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="contact" className="border-t border-slate-800 px-6 py-20">
          <div className="mx-auto grid max-w-6xl gap-12 lg:grid-cols-2">
            <div>
              <h2 className="text-3xl font-bold">Get in touch</h2>
              <p className="mt-3 text-slate-400">
                Ready to transform your customer communication? Request a free
                trial and our team will reach out within one business day.
              </p>
              <dl className="mt-8 space-y-4 text-sm">
                <div>
                  <dt className="font-medium text-slate-300">Phone</dt>
                  <dd>
                    <a
                      href="tel:+919072279999"
                      className="text-sky-400 hover:underline"
                    >
                      +91-907 227 9999
                    </a>
                  </dd>
                </div>
                <div>
                  <dt className="font-medium text-slate-300">Email</dt>
                  <dd>
                    <a
                      href="mailto:hello@bonvoice.com"
                      className="text-sky-400 hover:underline"
                    >
                      hello@bonvoice.com
                    </a>
                  </dd>
                </div>
                <div>
                  <dt className="font-medium text-slate-300">Headquarters</dt>
                  <dd className="text-slate-400">
                    Kochi, Kerala, India
                  </dd>
                </div>
              </dl>
            </div>
            <div className="rounded-2xl border border-slate-800 bg-slate-900/50 p-8">
              <ContactForm />
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-slate-800 px-6 py-8 text-center text-sm text-slate-500">
        <p>&copy; {new Date().getFullYear()} Bonvoice Solutions Pvt. Ltd. All rights reserved.</p>
      </footer>
    </div>
  );
}
