export default function TodoItem({ todo, index, onRemove }) {
  return (
    <li>
      {todo}
      <button onClick={() => onRemove(index)} className="button is-small is-danger ml-2">
        X
      </button>
    </li>
  );
}
