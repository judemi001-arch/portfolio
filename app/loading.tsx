export default function Loading() {
  return (
    <div className="skeleton-page" aria-busy="true" aria-live="polite">
      <div className="loader-mark" aria-hidden="true">
        <span className="loader-mark__word">khalifa!</span>
        <span className="loader-mark__bar" />
      </div>

      <div className="skeleton-hero container">
        <div className="skeleton skeleton-line" style={{ width: "18%" }} />
        <div className="skeleton skeleton-title" />
        <div className="skeleton skeleton-title" style={{ width: "72%" }} />
        <div className="skeleton skeleton-line" style={{ width: "40%", marginTop: 28 }} />
      </div>
    </div>
  );
}
