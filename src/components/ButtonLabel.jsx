export default function ButtonLabel({ children }) {
  return (
    <span className="button-label">
      <span>{children}</span>
      <span className="button-label-copy" aria-hidden="true">{children}</span>
    </span>
  );
}
