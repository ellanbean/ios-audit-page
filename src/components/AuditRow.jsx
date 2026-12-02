export default function AuditRow({ label, value, status }) {
  return (
    <li className={`as-item as-item--${status}`}>
      <span className={`as-dot as-dot--${status}`} aria-hidden="true" />
      <span className="as-item__label">{label}</span>
      <span className="as-item__value">{value}</span>
    </li>
  );
}