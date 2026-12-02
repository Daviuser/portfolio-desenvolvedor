export default function Brand({ compact = false }: { compact?: boolean }) {
  return (
    <span className={`brand-lockup${compact ? " compact" : ""}`}>
      <img src="/santiagotech-logo.jpeg" alt="SantiagoTech" />
    </span>
  );
}
