export default function PageIntro({ title, text, children }) {
  return (
    <section className="page-intro shell">
      <div className="page-heading">
        <p className="eyebrow">Pariwahan Saathi service guide</p>
        <h1>{title}</h1>
        <p>{text}</p>
      </div>
      {children}
    </section>
  );
}
