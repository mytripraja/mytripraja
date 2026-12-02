export default function Loading() {
  return (
    <main className="skeleton-page" aria-label="Loading page" aria-busy="true">
      <div className="skeleton-hero"><div className="container"><span/><h1/><p/></div></div>
      <div className="container skeleton-grid">
        {Array.from({ length: 6 }, (_, index) => <div className="skeleton-card" key={index}><i/><b/><span/><span/></div>)}
      </div>
    </main>
  )
}
