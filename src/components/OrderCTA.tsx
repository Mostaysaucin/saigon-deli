export default function OrderCTA() {
  const serviceOptions = [
    { label: "Dine-In", icon: "M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" },
    { label: "Takeout", icon: "M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" },
    { label: "Delivery", icon: "M13 16V6a1 1 0 00-1-1H4a1 1 0 00-1 1v10a1 1 0 001 1h1m8-1a1 1 0 01-1 1H9m4-1V8a1 1 0 011-1h2.586a1 1 0 01.707.293l3.414 3.414a1 1 0 01.293.707V16a1 1 0 01-1 1h-1m-6-1a1 1 0 001 1h1M5 17a2 2 0 104 0m-4 0a2 2 0 114 0m6 0a2 2 0 104 0m-4 0a2 2 0 114 0" },
    { label: "Curbside", icon: "M8 7h12m0 0l-4-4m4 4l-4 4m0 6H4m0 0l4 4m-4-4l4-4" },
  ];

  return (
    <section id="order" className="section-padding" style={{ backgroundColor: "var(--primary)" }}>
      <div className="max-w-6xl mx-auto text-center">
        {/* Headline */}
        <h2 className="font-heading text-4xl sm:text-5xl text-[var(--text-on-primary)] mb-4">
          Ready to Order?
        </h2>
        <p className="font-body text-lg text-[var(--text-on-primary)] opacity-90 mb-10 max-w-2xl mx-auto">
          Dine-in, takeout, delivery, or curbside pickup — however you want it
        </p>

        {/* Service Option Badges */}
        <div className="flex flex-wrap justify-center gap-4 mb-12">
          {serviceOptions.map((option) => (
            <div
              key={option.label}
              className="flex items-center gap-2 px-5 py-3 rounded-full"
              style={{
                backgroundColor: "rgba(255,255,255,0.1)",
                border: "1px solid rgba(255,255,255,0.2)",
              }}
            >
              <svg
                className="w-5 h-5 text-[var(--accent)]"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
                aria-hidden="true"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={1.5}
                  d={option.icon}
                />
              </svg>
              <span className="font-body text-sm font-medium text-[var(--text-on-primary)]">
                {option.label}
              </span>
            </div>
          ))}
        </div>

        {/* CTAs */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <a
            href="https://order.online/en/store/SaigonDeli-28063181"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center px-8 py-4 rounded-lg text-lg font-body font-medium transition-all duration-300 hover:scale-105"
            style={{
              backgroundColor: "var(--accent)",
              color: "var(--secondary)",
            }}
          >
            Order Online
          </a>
          <a
            href="tel:8138873888"
            className="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-lg text-lg font-body font-medium border-2 transition-all duration-300 hover:scale-105"
            style={{
              borderColor: "var(--text-on-primary)",
              color: "var(--text-on-primary)",
            }}
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
            </svg>
            Call (813) 887-3888
          </a>
        </div>
      </div>
    </section>
  );
}