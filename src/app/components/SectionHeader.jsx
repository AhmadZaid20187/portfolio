export default function SectionHeader({ num, label, status }) {
  return (
    <div className="section-divider">
      <span className="section-num">{num} / {label}</span>
      <span className="section-line" />
      <span className="section-status">{status}</span>
    </div>
  );
}
