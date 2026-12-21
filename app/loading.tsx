export default function Loading() {
  return (
    <div className="skeleton-page" aria-busy="true" aria-live="polite">
      <div className="skeleton-hero container">
        <div className="skeleton skeleton-line" style={{ width: "18%" }} />
        <div className="skeleton skeleton-title" />
        <div className="skeleton skeleton-title" style={{ width: "72%" }} />
        <div className="skeleton skeleton-line" style={{ width: "40%", marginTop: 28 }} />
      </div>
    </div>
  );
}
