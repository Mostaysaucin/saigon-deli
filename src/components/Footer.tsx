export default function Footer() {
  return (
    <footer className="section-padding" style={{ backgroundColor: "var(--primary-dark)" }}>
      <div className="max-w-6xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          {/* Column 1: Brand */}
          <div>
            <h3 className="font-heading text-2xl sm:text-3xl text-[var(--text-on-dark)] mb-3">
              Saigon Deli
            </h3>
            <p className="font-body text-sm text-[var(--text-on-dark)] opacity-70 mb-6">
              Authentic Vietnamese delights in the heart of Tampa. From steaming pho to crispy banh mi — loved by thousands since 2018.
            </p>
            {/* Badges */}
            <div className="flex flex-wrap gap-2">
              <span
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-body font-medium"
                style={{
                  backgroundColor: "rgba(212, 168, 83, 0.15)",
                  color: "var(--accent)",
                }}
              >
                <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 20 20" aria-hidden="true">
                  <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                </svg>
                Women-Owned
              </span>
              <span
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-body font-medium"
                style={{
                  backgroundColor: "rgba(212, 168, 83, 0.15)",
                  color: "var(--accent)",
                }}
              >
                <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 20 20" aria-hidden="true">
                  <path fillRule="evenodd" d="M3.172 5.172a4 4 0 015.656 0L10 6.343l1.172-1.171a4 4 0 115.656 5.656L10 17.657l-6.828-6.829a4 4 0 010-5.656z" clipRule="evenodd" />
                </svg>
                Veteran-Owned
              </span>
            </div>
          </div>

          {/* Column 2: Hours & Location */}
          <div>
            <h3 className="font-heading text-2xl sm:text-3xl text-[var(--text-on-dark)] mb-4">
              Hours & Location
            </h3>
            <div className="space-y-3">
              <div className="flex items-start gap-3">
                <svg className="w-5 h-5 text-[var(--accent)] mt-0.5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                <div className="font-body text-sm text-[var(--text-on-dark)] opacity-80">
                  <p>Mon-Wed, Fri-Sun: 8AM - 4PM</p>
                  <p className="text-[var(--error)]">Thursday: CLOSED</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <svg className="w-5 h-5 text-[var(--accent)] mt-0.5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                </svg>
                <p className="font-body text-sm text-[var(--text-on-dark)] opacity-80">
                  3858 W Waters Ave<br />
                  Tampa, FL 33614
                </p>
              </div>
              <div className="flex items-start gap-3">
                <svg className="w-5 h-5 text-[var(--accent)] mt-0.5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                </svg>
                <a
                  href="tel:8138873888"
                  className="font-body text-sm text-[var(--text-on-dark)] opacity-80 hover:opacity-100 transition-opacity"
                >
                  (813) 887-3888
                </a>
              </div>
            </div>
          </div>

          {/* Column 3: Follow Us & Quick Links */}
          <div>
            <h3 className="font-heading text-2xl sm:text-3xl text-[var(--text-on-dark)] mb-4">
              Follow Us
            </h3>
            <a
              href="https://www.instagram.com/saigon_deli_tampa"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2 rounded-lg transition-all duration-300 hover:scale-105 mb-6"
              style={{ backgroundColor: "rgba(255,255,255,0.1)" }}
            >
              <svg className="w-5 h-5 text-[var(--accent)]" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                <path d="M12.017 0C5.396 0 .029 5.367.029 11.987c0 5.079 3.158 9.417 7.618 11.162-.105-.949-.199-2.403.041-3.439.219-.937 1.406-5.957 1.406-5.957s-.359-.72-.359-1.781c0-1.668.967-2.914 2.171-2.914 1.023 0 1.518.769 1.518 1.69 0 1.029-.655 2.568-.994 3.995-.283 1.194.599 2.169 1.777 2.169 2.133 0 3.772-2.249 3.772-5.495 0-2.873-2.064-4.882-5.012-4.882-3.414 0-5.418 2.561-5.418 5.207 0 1.031.397 2.138.893 2.738a.36.36 0 01.083.345l-.333 1.36c-.053.22-.174.267-.402.161-1.499-.698-2.436-2.889-2.436-4.649 0-3.785 2.75-7.262 7.929-7.262 4.163 0 7.398 2.967 7.398 6.931 0 4.136-2.607 7.464-6.227 7.464-1.216 0-2.359-.631-2.75-1.378l-.748 2.853c-.271 1.043-1.002 2.35-1.492 3.146C9.57 23.812 10.763 24 12.017 24c6.624 0 11.99-5.367 11.99-11.988C24.007 5.367 18.641 0 12.017 0z" />
              </svg>
              <span className="font-body text-sm text-[var(--text-on-dark)]">
                @saigon_deli_tampa
              </span>
            </a>

            <h4 className="font-body text-sm uppercase tracking-wider text-[var(--text-on-dark)] opacity-50 mb-3">
              Quick Links
            </h4>
            <nav aria-label="Footer navigation">
              <ul className="space-y-2">
                {[
                  { label: "Home", href: "#home" },
                  { label: "Our Story", href: "#about" },
                  { label: "Menu", href: "#menu" },
                  { label: "Reviews", href: "#reviews" },
                  { label: "Gallery", href: "#gallery" },
                  { label: "Order Now", href: "#order" },
                  { label: "Location", href: "#location" },
                ].map((link) => (
                  <li key={link.label}>
                    <a
                      href={link.href}
                      className="font-body text-sm text-[var(--text-on-dark)] opacity-70 hover:opacity-100 hover:text-[var(--accent)] transition-all"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
          </div>
        </div>

        {/* Copyright */}
        <div
          className="mt-12 pt-8"
          style={{ borderTop: "1px solid rgba(255,255,255,0.1)" }}
        >
          <p className="font-body text-sm text-[var(--text-on-dark)] opacity-50 text-center">
            &copy; 2026 Saigon Deli. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}