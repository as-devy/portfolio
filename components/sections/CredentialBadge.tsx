const CREDENTIAL_URL = "https://www.coursera.org/account/accomplishments/professional-cert/7NB9QUIXGJO7";

export function CredentialBadge() {
  return (
    <a
      href={CREDENTIAL_URL}
      target="_blank"
      rel="noopener noreferrer"
      className="group mt-5 inline-flex items-center gap-3 rounded-sm border border-white/10 bg-white/[0.03] px-3.5 py-2.5 transition-colors hover:border-accent/50 hover:bg-white/[0.06]"
    >
      <svg viewBox="0 0 24 24" className="h-5 w-5 shrink-0 text-accent" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M12 2.5l7 2.8v5.4c0 4.4-2.9 8.2-7 9.8-4.1-1.6-7-5.4-7-9.8V5.3l7-2.8z" />
        <path d="M8.8 12.1l2.2 2.2 4.2-4.4" />
      </svg>
      <span className="flex flex-col">
        <span className="mono-label !text-[0.58rem] text-subtle">Credential</span>
        <span className="text-sm font-medium text-foreground">Meta Certified Full Stack Developer</span>
      </span>
      <span className="text-subtle transition-transform group-hover:translate-x-0.5 group-hover:text-accent" aria-hidden="true">&#8599;</span>
    </a>
  );
}
