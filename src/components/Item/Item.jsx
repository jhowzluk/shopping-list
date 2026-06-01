import "./Item.css";

export default function Item(props) {
  return (
    <li className={`item ${props.bought ? "bought" : ""}`}>
      <input type="checkbox" checked={props.bought} onChange={props.onToggleBought} />
      <span>{props.name} - Qty: {props.quantity}</span>
      <button onClick={props.onRemove}>Remove</button>
    </li>
  );
}