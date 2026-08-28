export default function FormHeading({ title, text }) {
  return (
    <div className="form-heading">
      <p className="eyebrow">Renewal service</p>
      <h1>{title}</h1>
      <p>{text}</p>
    </div>
  );
}
