export default function PageHeader() {
  return (
    <header className="as-head">
      <h2 className="as-head__title">Apple Support</h2>
      <p className="as-head__status">
        <span className="as-dot as-dot--pulse" aria-hidden="true" />
        Active Anomaly Detected
      </p>
    </header>
  );
}