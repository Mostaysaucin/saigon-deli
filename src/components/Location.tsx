export default function Location() {
  const hours = [
    { day: "Monday", time: "8:00 AM - 4:00 PM", closed: false },
    { day: "Tuesday", time: "8:00 AM - 4:00 PM", closed: false },
    { day: "Wednesday", time: "8:00 AM - 4:00 PM", closed: false },
    { day: "Thursday", time: "CLOSED", closed: true },
    { day: "Friday", time: "8:00 AM - 4:00 PM", closed: false },
    { day: "Saturday", time: "8:00 AM - 4:00 PM", closed: false },
    { day: "Sunday", time: "8:00 AM - 4:00 PM", closed: false },
  ];

  return (
    <section id="location" className="section-padding" style={{ backgroundColor: "var(--surface)" }}>
      <div className="max-w-6xl mx-auto">
        {/* Section Title */}
        <p className="font-body text-sm uppercase tracking-widest text-[var(--accent)] mb-2 text-center">
          Visit Us
        </p>
        <h2 className="font-heading text-4xl sm:text-5xl text-[var(--text-primary)] text-center mb-12">
          Find Us on Waters Ave
        </h2>

        {/* Split Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Map */}
          <div className="relative rounded-2xl overflow-hidden shadow-lg min-h-[400px]">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3520.6!2d-82.4901!3d28.0124!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x88c2c5a51c4b1c3f%3A0x1234567890abcdef!2s3858%20W%20Waters%20Ave%2C%20Tampa%2C%20FL%2033614!5e0!3m2!1sen!2sus!4v1707600000000!5m2!1sen!2sus"
              width="100%"
              height="100%"
              style={{ border: 0, minHeight: "400px" }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Saigon Deli location on Google Maps"
            />
          </div>

          {/* Info Card */}
          <div
            className="p-8 rounded-2xl shadow-lg"
            style={{ backgroundColor: "var(--background)" }}
          >
            {/* Address */}
            <div className="flex items-start gap-4 mb-8">
              <div
                className="w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0"
                style={{ backgroundColor: "rgba(27, 77, 62, 0.1)" }}
              >
                <svg className="w-6 h-6 text-[var(--primary)]" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                </svg>
              </div>
              <div>
                <h3 className="font-heading text-2xl sm:text-3xl text-[var(--text-primary)] mb-1">
                  Address
                </h3>
                <p className="font-body text-base text-[var(--text-secondary)]">
                  3858 W Waters Ave<br />
                  Tampa, FL 33614
                </p>
                <a
                  href="https://www.google.com/maps/dir//3858+W+Waters+Ave,+Tampa,+FL+33614"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 font-body text-sm font-medium mt-2 transition-colors"
                  style={{ color: "var(--primary)" }}
                >
                  Get Directions
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                  </svg>
                </a>
              </div>
            </div>

            {/* Phone */}
            <div className="flex items-start gap-4 mb-8">
              <div
                className="w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0"
                style={{ backgroundColor: "rgba(27, 77, 62, 0.1)" }}
              >
                <svg className="w-6 h-6 text-[var(--primary)]" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                </svg>
              </div>
              <div>
                <h3 className="font-heading text-2xl sm:text-3xl text-[var(--text-primary)] mb-1">
                  Phone
                </h3>
                <a
                  href="tel:8138873888"
                  className="font-body text-base transition-colors"
                  style={{ color: "var(--text-secondary)" }}
                >
                  (813) 887-3888
                </a>
              </div>
            </div>

            {/* Hours */}
            <div className="flex items-start gap-4">
              <div
                className="w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0"
                style={{ backgroundColor: "rgba(27, 77, 62, 0.1)" }}
              >
                <svg className="w-6 h-6 text-[var(--primary)]" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <div className="flex-1">
                <h3 className="font-heading text-2xl sm:text-3xl text-[var(--text-primary)] mb-3">
                  Hours
                </h3>
                <div className="space-y-2">
                  {hours.map((schedule) => (
                    <div
                      key={schedule.day}
                      className={`flex justify-between items-center py-1.5 px-3 rounded-lg ${
                        schedule.closed ? "font-medium" : ""
                      }`}
                      style={{
                        backgroundColor: schedule.closed
                          ? "rgba(220, 38, 38, 0.08)"
                          : "transparent",
                      }}
                    >
                      <span
                        className="font-body text-sm"
                        style={{
                          color: schedule.closed
                            ? "var(--error)"
                            : "var(--text-secondary)",
                        }}
                      >
                        {schedule.day}
                      </span>
                      <span
                        className="font-body text-sm font-medium"
                        style={{
                          color: schedule.closed
                            ? "var(--error)"
                            : "var(--text-primary)",
                        }}
                      >
                        {schedule.time}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}