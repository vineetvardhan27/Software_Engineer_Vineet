const LINKS = [
  {
    label: "Resume",
    href: "https://drive.google.com/file/d/1wball3aNJ7tvD9DwJsj_vrwlcchcfshN/view?usp=drive_link",
    icon: (
      <svg className="h-4 w-4" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
        <path d="M4 14V2h5l3 3v9H4z" />
        <path d="M9 2v3h3" />
        <path d="M6 8h4M6 10.5h4" />
      </svg>
    ),
    primary: true,
  },
  {
    label: "GitHub",
    href: "https://github.com/vineetvardhan27",
    icon: (
      <svg className="h-4 w-4" viewBox="0 0 16 16" fill="currentColor" aria-hidden="true">
        <path d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27.68 0 1.36.09 2 .27 1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.013 8.013 0 0016 8c0-4.42-3.58-8-8-8z" />
      </svg>
    ),
  },
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/vineet27/",
    icon: (
      <svg className="h-4 w-4" viewBox="0 0 16 16" fill="currentColor" aria-hidden="true">
        <path d="M0 1.146C0 .513.526 0 1.175 0h13.65C15.474 0 16 .513 16 1.146v13.708c0 .633-.526 1.146-1.175 1.146H1.175C.526 16 0 15.487 0 14.854V1.146zm4.943 12.248V6.169H2.542v7.225h2.401zm-1.2-8.212c.837 0 1.358-.554 1.358-1.248-.015-.709-.52-1.248-1.342-1.248-.822 0-1.359.54-1.359 1.248 0 .694.521 1.248 1.327 1.248h.016zm4.908 8.212V9.359c0-.216.016-.432.08-.586.173-.431.568-.878 1.232-.878.869 0 1.216.662 1.216 1.634v3.865h2.401V9.25c0-2.22-1.184-3.252-2.764-3.252-1.274 0-1.845.7-2.165 1.193v.025h-.016l.016-.025V6.169h-2.4c.03.678 0 7.225 0 7.225h2.4z" />
      </svg>
    ),
  },
  {
    label: "LeetCode",
    href: "https://leetcode.com/u/vineetvardhan/",
    icon: (
      <svg className="h-4 w-4" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d="M13.483 0a1.374 1.374 0 0 0-.961.438L7.116 6.226l-3.854 4.126a5.266 5.266 0 0 0-1.209 2.104 5.35 5.35 0 0 0-.125.513 5.527 5.527 0 0 0 .062 2.362 5.83 5.83 0 0 0 .349 1.017 5.938 5.938 0 0 0 1.271 1.818l4.277 4.193.039.038c2.248 2.165 5.852 2.133 8.063-.074l2.396-2.392c.54-.54.54-1.414.003-1.955a1.378 1.378 0 0 0-1.951-.003l-2.396 2.392a3.021 3.021 0 0 1-4.205.038l-.02-.019-4.276-4.193c-.652-.64-.972-1.469-.948-2.263a2.68 2.68 0 0 1 .066-.523 2.545 2.545 0 0 1 .619-1.164L9.13 8.114c1.058-1.134 3.204-1.27 4.43-.278l.842.696a1.374 1.374 0 0 0 1.934-.17 1.38 1.38 0 0 0-.17-1.934l-.842-.697c-2.166-1.755-5.25-1.517-7.174.263l-1.292 1.292 5.346-5.088A1.374 1.374 0 0 0 13.483 0z" />
        <path d="M14.028 19.262l.035-.036a1.381 1.381 0 0 0-1.95-1.953l-.036.035c-1.127 1.128-2.933 1.161-4.103.074l-.04-.038-1.138-1.116a1.38 1.38 0 0 0-1.926-.018 1.376 1.376 0 0 0-.018 1.927l1.138 1.116.04.038c2.228 2.14 5.794 2.107 7.998-.029z" />
      </svg>
    ),
  },
  {
    label: "Email",
    href: "mailto:vineetvardhanwork@gmail.com",
    icon: (
      <svg className="h-4 w-4" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
        <rect x="1" y="3" width="14" height="10" rx="2" />
        <path d="M1 5l7 4 7-4" />
      </svg>
    ),
  },
] as const;

const Footer = () => {
  return (
    <footer id="contact" className="border-t border-border py-16 md:py-20">
      <div className="container mx-auto px-6">
        <div className="mx-auto max-w-2xl text-center">
          <p className="mb-3 font-mono text-xs font-medium uppercase tracking-widest text-signal">
            Get in Touch
          </p>
          <h2 className="font-display text-3xl font-bold tracking-tight sm:text-4xl">
            Let's build something.
          </h2>
          <p className="mt-4 font-body text-base text-mist">
            Open to SDE roles at product companies. One click away.
          </p>

          {/* Links row */}
          <div className="mt-10 flex flex-wrap items-center justify-center gap-3">
            {LINKS.map((link) => (
              <a
                key={link.label}
                href={link.href}
                target={link.href.startsWith("http") ? "_blank" : undefined}
                rel={link.href.startsWith("http") ? "noopener noreferrer" : undefined}
                className={`inline-flex items-center gap-2 rounded-lg px-4 py-2.5 font-body text-sm font-medium transition-all duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-signal ${link.primary
                    ? "bg-signal text-white shadow-md shadow-signal/20 hover:shadow-lg hover:shadow-signal/30 hover:bg-signal/90"
                    : "border border-border bg-panel text-mist hover:border-signal/40 hover:text-signal"
                  }`}
              >
                {link.icon}
                {link.label}
              </a>
            ))}
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-16 flex flex-col items-center justify-between gap-4 border-t border-border pt-8 sm:flex-row">
          <p className="font-body text-xs text-mist/60">
            © {new Date().getFullYear()} Vineet Vardhan. Built with React & Tailwind.
          </p>
          <p className="font-mono text-xs text-mist/40">
            Kolkata, India
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;