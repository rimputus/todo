export default function Row({ item, onDelete }) {
  return (
    <li>
      {item.description}
      <button onClick={onDelete}>Delete</button>
    </li>
  )
}
