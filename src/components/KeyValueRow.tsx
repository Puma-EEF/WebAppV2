/**
 * Key-Value Display Row Component
 * 
 * Simple two-column layout for displaying labeled data.
 * Used throughout info panels for consistent key-value pair formatting.
 * 
 * @param k - Label text (left column)
 * @param v - Value content (right column, accepts any React node)
 * 
 * @example
 * <KeyValueRow k="Type" v={<span>Fire/Flying</span>} />
 * <KeyValueRow k="HP" v={78} />
 */
export default function KeyValueRow({
  k,
  v,
}: {
  k: string;
  v: React.ReactNode;
}) {
  return (
    <div
      style={{
        display: "grid",
        gridTemplateColumns: "140px 1fr",
        gap: 10,
        padding: "6px 0",
        borderBottom: "1px solid #f0f0f0",
      }}
    >
      <div style={{ fontWeight: 900, opacity: 0.75 }}>{k}</div>
      <div>{v}</div>
    </div>
  );
}
