export default function CoursesLoading() {
  return (
    <div className="pub-body" aria-busy="true" aria-label="Loading courses">
      <div className="container-wide">
        <div style={{ display: "flex", flexDirection: "column", gap: 12, marginBottom: 24 }}>
          <div className="skeleton" style={{ width: 220, height: 28 }} />
          <div className="skeleton" style={{ width: 420, maxWidth: "100%", height: 12 }} />
        </div>
        <div className="catalog">
          <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
            {[0, 1, 2, 3, 4].map((index) => (
              <div className="skeleton" key={index} style={{ height: 16, width: index % 2 ? "70%" : "90%" }} />
            ))}
          </div>
          <div className="catalog-grid">
            {[0, 1, 2, 3, 4, 5].map((index) => (
              <div className="card" key={index} style={{ overflow: "hidden" }}>
                <div className="skeleton" style={{ aspectRatio: "16/9", borderRadius: 0 }} />
                <div style={{ padding: 16, display: "flex", flexDirection: "column", gap: 10 }}>
                  <div className="skeleton" style={{ width: 80, height: 12 }} />
                  <div className="skeleton" style={{ width: "85%", height: 16 }} />
                  <div className="skeleton" style={{ width: "60%", height: 10 }} />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
