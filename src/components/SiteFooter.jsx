const LINKS = ["Privacy Policy", "Terms of Use", "Legal", "Security Bulletins"];

export default function SiteFooter() {
  return (
    <footer className="as-foot">
      <p className="as-foot__note">
        iPhone security employs hardware-enforced sandboxing. “Virus” warnings
        frequently indicate rogue profile enrollment, calendar subscription
        hijack loops, or browser cache injection. Do not ignore persistent
        alerts.
      </p>
      <div className="as-foot__bar">
        <p className="as-foot__legal">
          Copyright © 2026 Apple Inc. All rights reserved.
        </p>
        <nav className="as-foot__links" aria-label="Footer">
          {LINKS.map((link) => (
            <a key={link} href="#">
              {link}
            </a>
          ))}
        </nav>
      </div>
    </footer>
  );
}