const columns = [
  {
    title: "Product",
    links: [
      { label: "Live call", href: "#product" },
      { label: "How it works", href: "#how-it-works" },
      { label: "Platform", href: "#platform" },
      { label: "Integrations", href: "#integrations" },
    ],
  },
  {
    title: "Solutions",
    links: [
      { label: "Industries", href: "#industries" },
      { label: "Inbound", href: "#product" },
      { label: "Outbound", href: "#platform" },
    ],
  },
  {
    title: "Company",
    links: [
      { label: "Contact", href: "#demo" },
      { label: "Book a demo", href: "#demo" },
      { label: "FAQ", href: "#faq" },
    ],
  },
];

export function Footer() {
  return (
    <footer className="border-t border-border pb-8 pt-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-[1.4fr_repeat(3,1fr)]">
          <div>
            <a
              href="#top"
              className="font-serif text-2xl tracking-tight text-foreground"
            >
              Parasaite
            </a>
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-muted">
              AI voice agents for teams that can&apos;t afford a missed call.
            </p>
          </div>

          {columns.map((col) => (
            <div key={col.title}>
              <h3 className="mb-4 text-sm font-medium text-foreground">{col.title}</h3>
              <ul className="space-y-2.5">
                {col.links.map((link) => (
                  <li key={link.label}>
                    <a
                      href={link.href}
                      className="text-sm text-muted transition-colors hover:text-foreground"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-12 flex flex-col gap-3 border-t border-border pt-6 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-sm text-muted">
            © {new Date().getFullYear()} Parasaite
          </p>
          <p className="text-sm text-muted">Answer · Qualify · Book · Support</p>
        </div>
      </div>
    </footer>
  );
}
