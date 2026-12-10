import type { ReactNode } from "react";

function Block({ width = "100%", height = 14, radius = 6 }: { width?: string | number; height?: number; radius?: number }) {
  return <div className="skeleton" style={{ width, height, borderRadius: radius }} />;
}

export function AppSkeleton({ children }: { children?: ReactNode }) {
  return (
    <div aria-busy="true" aria-label="Loading content" style={{ display: "flex", flexDirection: "column", gap: 20 }}>
      <div style={{ display: "flex", justifyContent: "space-between", gap: 16, flexWrap: "wrap" }}>
        <div style={{ display: "flex", flexDirection: "column", gap: 10, minWidth: 220 }}>
          <Block width={180} height={24} />
          <Block width={320} height={12} />
        </div>
        <Block width={140} height={38} radius={10} />
      </div>
      <div className="stat-grid">
        {[0, 1, 2, 3].map((index) => (
          <div className="card" key={index} style={{ padding: 20, display: "flex", flexDirection: "column", gap: 12 }}>
            <div style={{ display: "flex", justifyContent: "space-between" }}>
              <Block width={90} height={10} />
              <Block width={28} height={28} radius={8} />
            </div>
            <Block width={110} height={26} />
            <Block width={150} height={10} />
          </div>
        ))}
      </div>
      <div className="dash-split">
        <div className="card" style={{ padding: 20, display: "flex", flexDirection: "column", gap: 14 }}>
          <Block width={190} height={16} />
          <Block height={230} radius={10} />
        </div>
        <div className="card" style={{ padding: 20, display: "flex", flexDirection: "column", gap: 14 }}>
          <Block width={140} height={16} />
          {[0, 1, 2, 3].map((index) => (
            <div key={index} style={{ display: "flex", gap: 10, alignItems: "center" }}>
              <Block width={30} height={30} radius={8} />
              <div style={{ display: "flex", flexDirection: "column", gap: 5, flex: 1 }}>
                <Block width="80%" height={10} />
                <Block width="50%" height={9} />
              </div>
            </div>
          ))}
        </div>
      </div>
      {children}
      <span className="sr-only">Loading…</span>
    </div>
  );
}
