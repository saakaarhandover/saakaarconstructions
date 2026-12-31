
import Link from "next/link";

const footerLinks = [
  { label: "Home", href: "/" },
  { label: "About Us", href: "/about" },
  { label: "Our Journey", href: "/journey" },
  { label: "All Projects", href: "/projects" },
  {
    label: "Saakaar Aqua City",
    href: "/projects/saakaar-aqua-city",
  },
  { label: "Insights", href: "/insights" },
  { label: "Contact", href: "/contact" },
];

export default function Footer() {
  return (
    <footer className="relative overflow-hidden border-t border-white/10 bg-[#111110] text-[#f3f0e9]">
      <div className="mx-auto max-w-[1500px] px-6 pb-8 pt-16 md:px-12 md:pt-20 lg:px-20">

        <div className="grid grid-cols-1 gap-12 md:grid-cols-2 lg:grid-cols-[1.4fr_0.7fr_1fr] lg:gap-20">

          {/* Brand */}
          <div>
            <Link href="/" className="inline-block">
              <span className="font-display text-4xl tracking-wide">
                SAAKAAR
              </span>
              <span className="mt-1 block text-[9px] uppercase tracking-[0.35em] text-[#c4a46a]">
                Constructions
              </span>
            </Link>

            <p className="mt-7 max-w-[390px] text-sm leading-7 text-white/55">
              Building with purpose, guided by experience and a vision
              for creating meaningful spaces that stand the test of time.
            </p>

            <p className="mt-6 text-[10px] uppercase tracking-[0.2em] text-[#c4a46a]">
              Building Since 1996
            </p>
          </div>

          {/* Navigation */}
          <div>
            <h3 className="mb-7 text-[10px] font-semibold uppercase tracking-[0.25em] text-[#c4a46a]">
              Explore
            </h3>

            <ul className="space-y-4">
              {footerLinks.map((item) => (
                <li key={item.label}>
                  <Link
                    href={item.href}
                    className="text-sm text-white/60 transition-colors duration-300 hover:text-[#c4a46a]"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="mb-7 text-[10px] font-semibold uppercase tracking-[0.25em] text-[#c4a46a]">
              Connect With Us
            </h3>

            <p className="max-w-[330px] text-sm leading-7 text-white/55">
              Have a project in mind or looking to know more about
              Saakaar Constructions? We would be glad to hear from you.
            </p>

            <Link
              href="/contact"
              className="mt-7 inline-flex items-center gap-4 border-b border-[#c4a46a]/60 pb-3 text-[10px] font-semibold uppercase tracking-[0.2em] text-[#c4a46a] transition-all duration-300 hover:gap-6 hover:text-white"
            >
              Start a Conversation
              <span aria-hidden="true">↗</span>
            </Link>
          </div>
        </div>

        {/* Bottom line */}
        <div className="mt-16 flex flex-col justify-between gap-5 border-t border-white/10 pt-7 md:flex-row md:items-center">
  <p className="text-[10px] tracking-[0.12em] text-white/40">
    © 2026 Saakaar Constructions. All Rights Reserved.
  </p>

  <p className="text-[10px] uppercase tracking-[0.18em] text-white/35">
    Built on Trust. Shaped by Vision.
  </p>
</div>
      </div>
    </footer>
  );
}
