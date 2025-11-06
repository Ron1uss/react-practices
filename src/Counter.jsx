import { useReducer } from "react";

const INCREMENT_COUNT = "increment";
const DECREMENT_COUNT = "decrement";
const CHANGE_VALUE_TO_ADD = "change_value_to_add";
const ADD_VALUE_TO_COUNT = "add_value_to_count";

const reducer = (state, action) => {
  switch (action.type) {
    case INCREMENT_COUNT:
      return { ...state, count: state.count + 1 };

    case DECREMENT_COUNT:
      return { ...state, count: state.count - 1 };

    case CHANGE_VALUE_TO_ADD:
      return { ...state, valueToAdd: action.payload };

    case ADD_VALUE_TO_COUNT:
      return {
        ...state,
        count: state.count + state.valueToAdd,
        valueToAdd: 0,
      };

    default:
      return state;
  }
};

function Counter() {
  const [state, dispatch] = useReducer(reducer, { count: 0, valueToAdd: 0 });

  const increment = () => {
    dispatch({ type: INCREMENT_COUNT });
  };

  const decrement = () => {
    dispatch({ type: DECREMENT_COUNT });
  };

  const handleChange = (evt) => {
    const value = Number(evt.target.value) || 0;
    dispatch({ type: CHANGE_VALUE_TO_ADD, payload: value });
  };

  const handleSubmit = (evt) => {
    evt.preventDefault();
    dispatch({ type: ADD_VALUE_TO_COUNT });
  };

  return (
    <div style={{ textAlign: "center", marginTop: "2rem" }}>
      <h1>Счётчик: {state.count}</h1>
      <button onClick={increment}>Увеличить</button>
      <button onClick={decrement}>Уменьшить</button>

      <form onSubmit={handleSubmit} style={{ marginTop: "1rem" }}>
        <label>Добавить значение</label>
        <br />
        <input
          type="number"
          onChange={handleChange}
          value={state.valueToAdd || ""}
        />
        <button type="submit">Добавить</button>
      </form>
    </div>
  );
}

export default Counter;
