export default function PlayerLoading() {
  return (
    <div className="immersive-shell" style={{ padding: "var(--space-4)" }} aria-busy="true" aria-label="Loading course player">
      <div className="skeleton" style={{ height: 56, borderRadius: 10, marginBottom: 16 }} />
      <div className="player-shell" style={{ minHeight: "auto" }}>
        <div>
          <div className="skeleton" style={{ aspectRatio: "16 / 9", borderRadius: 0 }} />
          <div style={{ padding: 20, display: "flex", flexDirection: "column", gap: 10 }}>
            <div className="skeleton" style={{ height: 22, width: "55%" }} />
            <div className="skeleton" style={{ height: 12, width: "32%" }} />
            <div className="skeleton" style={{ height: 34, width: "100%", marginTop: 12 }} />
          </div>
        </div>
        <div style={{ padding: 16, display: "flex", flexDirection: "column", gap: 10, borderLeft: "1px solid var(--border)" }}>
          {Array.from({ length: 8 }).map((_, index) => (
            <div className="skeleton" key={index} style={{ height: 26, width: index % 2 ? "80%" : "100%" }} />
          ))}
        </div>
      </div>
    </div>
  );
}
