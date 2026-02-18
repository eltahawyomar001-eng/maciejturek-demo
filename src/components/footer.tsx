import Link from "next/link";

export function Footer() {
  return (
    <footer className="bg-[#1a1f25] pt-16 pb-8 text-white/70">
      <div className="mx-auto max-w-[1120px] px-6">
        <div className="mb-12 grid gap-10 sm:grid-cols-2 lg:grid-cols-[2fr_1fr_1fr_1fr]">
          <div>
            <Link href="/" className="mb-4 inline-block text-lg font-bold text-white">
              maciejturek
            </Link>
            <p className="mb-4 text-sm text-white/50">
              Revenue-focused growth consulting for scaling tech companies. Based in Amsterdam.
            </p>
            <a href="mailto:maciej@turek.com" className="text-sm text-white/70 hover:text-white transition-colors">
              maciej@turek.com
            </a>
          </div>
          <div>
            <h4 className="mb-4 text-xs font-bold uppercase tracking-widest text-white">Services</h4>
            <ul className="space-y-2 text-sm">
              <li><Link href="/services" className="text-white/45 hover:text-white transition-colors">Audit &amp; Strategy</Link></li>
              <li><Link href="/services" className="text-white/45 hover:text-white transition-colors">Funnel Fix</Link></li>
              <li><Link href="/services" className="text-white/45 hover:text-white transition-colors">Growth Partnership</Link></li>
            </ul>
          </div>
          <div>
            <h4 className="mb-4 text-xs font-bold uppercase tracking-widest text-white">Company</h4>
            <ul className="space-y-2 text-sm">
              <li><Link href="/results" className="text-white/45 hover:text-white transition-colors">Results</Link></li>
              <li><Link href="/contact" className="text-white/45 hover:text-white transition-colors">Contact</Link></li>
            </ul>
          </div>
          <div>
            <h4 className="mb-4 text-xs font-bold uppercase tracking-widest text-white">Connect</h4>
            <ul className="space-y-2 text-sm">
              <li><a href="https://linkedin.com/in/maciejturek/" target="_blank" rel="noopener" className="text-white/45 hover:text-white transition-colors">LinkedIn</a></li>
              <li><a href="https://wa.me/31636455101" target="_blank" rel="noopener" className="text-white/45 hover:text-white transition-colors">WhatsApp</a></li>
            </ul>
          </div>
        </div>
        <div className="flex flex-wrap items-center justify-between gap-4 border-t border-white/8 pt-8 text-xs text-white/35">
          <span>&copy; 2025 Maciej Turek. All rights reserved.</span>
          <span>Amsterdam, Netherlands</span>
        </div>
      </div>
    </footer>
  );
}
