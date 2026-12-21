import { Mail, MapPin, Phone } from 'lucide-react';

interface FooterProps {
  onOpenAuth: (mode: 'login' | 'signup') => void;
}

export function Footer({ onOpenAuth }: FooterProps) {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-[#17152B] text-white/80 border-t border-white/10">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-8">
          {/* Brand */}
          <div className="lg:col-span-4 space-y-4">
            <a
              href="#home"
              className="inline-flex font-display text-2xl font-extrabold tracking-tight text-white"
            >
              <span>Engli</span>
              <span className="text-[#9B82FA]">fy</span>
            </a>
            <p className="text-sm leading-relaxed text-white/65 max-w-sm">
              Englify helps ambitious learners master real-world English through
              structured video lessons, AI speaking practice, and measurable
              progress tracking.
            </p>
            <div className="flex items-center gap-3 pt-2">
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noreferrer"
                aria-label="Englify on Instagram"
                className="w-9 h-9 rounded-xl bg-white/8 hover:bg-[#7655F7] text-white flex items-center justify-center transition-colors"
              >
                <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
                  <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
                  <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                  <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
                </svg>
              </a>
              <a
                href="https://linkedin.com"
                target="_blank"
                rel="noreferrer"
                aria-label="Englify on LinkedIn"
                className="w-9 h-9 rounded-xl bg-white/8 hover:bg-[#7655F7] text-white flex items-center justify-center transition-colors"
              >
                <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
                  <rect width="4" height="12" x="2" y="9" />
                  <circle cx="4" cy="4" r="2" />
                </svg>
              </a>
              <a
                href="https://youtube.com"
                target="_blank"
                rel="noreferrer"
                aria-label="Englify on YouTube"
                className="w-9 h-9 rounded-xl bg-white/8 hover:bg-[#7655F7] text-white flex items-center justify-center transition-colors"
              >
                <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M22.54 6.42a2.78 2.78 0 0 0-1.94-2C18.88 4 12 4 12 4s-6.88 0-8.6.46a2.78 2.78 0 0 0-1.94 2A29 29 0 0 0 1 11.75a29 29 0 0 0 .46 5.33A2.78 2.78 0 0 0 3.4 19c1.72.46 8.6.46 8.6.46s6.88 0 8.6-.46a2.78 2.78 0 0 0 1.94-2 29 29 0 0 0 .46-5.25 29 29 0 0 0-.46-5.33z" />
                  <polygon points="9.75 15.02 15.5 11.75 9.75 8.48 9.75 15.02" />
                </svg>
              </a>
              <a
                href="https://x.com"
                target="_blank"
                rel="noreferrer"
                aria-label="Englify on X"
                className="w-9 h-9 rounded-xl bg-white/8 hover:bg-[#7655F7] text-white flex items-center justify-center transition-colors"
              >
                <svg className="w-3.5 h-3.5" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
                </svg>
              </a>
            </div>
          </div>

          {/* Navigation */}
          <div className="lg:col-span-2">
            <h3 className="font-display text-sm font-bold text-white mb-4">
              Navigation
            </h3>
            <ul className="space-y-2.5 text-sm">
              <li>
                <a href="#home" className="text-white/65 hover:text-white transition-colors">
                  Home
                </a>
              </li>
              <li>
                <a href="#features" className="text-white/65 hover:text-white transition-colors">
                  Features
                </a>
              </li>
              <li>
                <a href="#courses" className="text-white/65 hover:text-white transition-colors">
                  Courses
                </a>
              </li>
              <li>
                <a href="#pricing" className="text-white/65 hover:text-white transition-colors">
                  Pricing
                </a>
              </li>
              <li>
                <a href="#about" className="text-white/65 hover:text-white transition-colors">
                  About Us
                </a>
              </li>
            </ul>
          </div>

          {/* Account */}
          <div className="lg:col-span-3">
            <h3 className="font-display text-sm font-bold text-white mb-4">
              Learning Tracks
            </h3>
            <ul className="space-y-2.5 text-sm">
              <li>
                <a href="#courses" className="text-white/65 hover:text-white transition-colors">
                  Everyday Fluency (A1–B2)
                </a>
              </li>
              <li>
                <a href="#courses" className="text-white/65 hover:text-white transition-colors">
                  Business English
                </a>
              </li>
              <li>
                <a href="#courses" className="text-white/65 hover:text-white transition-colors">
                  IELTS Preparation
                </a>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onOpenAuth('signup')}
                  className="text-[#B5A3FC] hover:text-white transition-colors"
                >
                  Create Free Account
                </button>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div className="lg:col-span-3">
            <h3 className="font-display text-sm font-bold text-white mb-4">
              Contact
            </h3>
            <ul className="space-y-3 text-sm text-white/65">
              <li className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-[#9B82FA] shrink-0" />
                <a href="mailto:hello@englify.edu" className="hover:text-white transition-colors">
                  hello@englify.edu
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-[#9B82FA] shrink-0" />
                <span className="tabular-nums">+44 20 7946 0184</span>
              </li>
              <li className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-[#9B82FA] shrink-0 mt-0.5" />
                <span>24 Shoreditch High St, London</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-14 pt-6 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-white/50">
          <p>© {year} Englify Education Ltd. All rights reserved.</p>
          <div className="flex items-center gap-5">
            <a href="#home" className="hover:text-white/80 transition-colors">
              Privacy Policy
            </a>
            <a href="#home" className="hover:text-white/80 transition-colors">
              Terms of Service
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
