import React, { useReducer } from "react";
import { counterReducer, initialState } from "../reducer/counterReducer";

function Dashboard() {

  const [state, dispatch] = useReducer(
    counterReducer,
    initialState
  );

  return (

    <div className="p-8">

      <h1 className="text-4xl font-bold mb-8">
        Dashboard
      </h1>

      <div className="bg-gray-100 p-6 rounded-lg shadow w-80">

        <h2 className="text-2xl font-semibold mb-4">
          Counter: {state.count}
        </h2>

        <div className="flex gap-3">

          <button
            onClick={() => dispatch({ type: "INCREMENT" })}
            className="bg-green-600 text-white px-4 py-2 rounded"
          >
            +
          </button>

          <button
            onClick={() => dispatch({ type: "DECREMENT" })}
            className="bg-red-600 text-white px-4 py-2 rounded"
          >
            -
          </button>

          <button
            onClick={() => dispatch({ type: "RESET" })}
            className="bg-blue-600 text-white px-4 py-2 rounded"
          >
            Reset
          </button>

        </div>

      </div>

    </div>

  );
}

export default Dashboard;