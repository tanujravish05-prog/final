export default function Stars({ rating }) {
  return (
    <span style={{ color: 'var(--warning)', fontSize: 13 }}>
      {'★'.repeat(Math.floor(rating))}
      {'☆'.repeat(5 - Math.floor(rating))}
      <span style={{ color: 'var(--slate)', marginLeft: 4 }}>{rating}</span>
    </span>
  )
}