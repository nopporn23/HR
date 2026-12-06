export default function Loading() {
  return (
    <main id="main" className="wrap" style={{ padding: "48px 0" }} aria-busy="true" aria-label="กำลังโหลด">
      <div className="skel" style={{ height: 40, width: "40%", marginBottom: 24 }} />
      <div className="skel" style={{ height: 20, width: "70%", marginBottom: 40 }} />
      <div className="g3">{[0, 1, 2, 3, 4, 5].map((i) => <div key={i} className="skel" style={{ height: 160 }} />)}</div>
    </main>
  );
}
