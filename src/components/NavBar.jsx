import { NAV_ITEMS } from "../data/audit.js";

export default function NavBar() {
  return (
    <nav className="as-nav" aria-label="Apple">
      <a className="as-nav__apple" href="/" aria-label="Apple home">
        <svg viewBox="0 0 14 17" width="14" height="17" aria-hidden="true">
          <path
            fill="currentColor"
            d="M11.6 9c0-1.9 1.5-2.8 1.6-2.9-1-1.4-2.4-1.6-2.9-1.6-1.2-.1-2.4.7-3 .7-.6 0-1.6-.7-2.6-.7C3.4 4.5 2 5.3 1.3 6.6c-1.4 2.5-.4 6.1 1 8.1.7 1 1.5 2.1 2.5 2 .9 0 1.3-.6 2.4-.6 1.1 0 1.4.6 2.4.6 1 0 1.7-1 2.3-2 .5-.7.8-1.4 1-2.2-.1 0-1.3-.5-1.3-2.5zM9.7 3.3c.5-.6.9-1.5.8-2.3-.8 0-1.8.5-2.4 1.1-.5.5-.9 1.4-.8 2.3.9.1 1.8-.5 2.4-1.1z"
          />
        </svg>
      </a>
      <div className="as-nav__links">
        {NAV_ITEMS.map((item) => (
          <a key={item} className="as-nav__link" href="#">
            {item}
          </a>
        ))}
      </div>
      <a className="as-nav__aside" href="#">
        Security Advisory
      </a>
    </nav>
  );
}