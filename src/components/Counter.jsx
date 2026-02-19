// import { useSelector, useDispatch } from "react-redux";
// import {
//   increment,
//   decrement,
//   reset,
//   incrementByAmount,
// } from "../features/counter/counterSlice";
// import { useState } from "react";

// const Counter = () => {
//   const count = useSelector((state) => state.counter.value);
//   const dispatch = useDispatch();

//   const [incrementAmount, setIncrementAmount] = useState(0);

//   const addValue = Number(incrementAmount) || 0;  

//   const resetAll = () => {
//     setIncrementAmount(0);
//     dispatch(reset());
//   };

//   return (
//     <div>
//       <h2>Count: {count}</h2>

//       <button onClick={() => dispatch(increment())}>+</button>
//       <button onClick={() => dispatch(decrement())}>-</button>

//       <input
//         type="number"
//         value={incrementAmount}
//         onChange={(e) => setIncrementAmount(e.target.value)}  
//       />

//       <div>
//         <button onClick={() => dispatch(incrementByAmount(addValue))}>
//           Add amount
//         </button>

//         <button onClick={resetAll}>Reset</button>
//       </div>
//     </div>
//   );
// };

// export default Counter;



//1..........counter app
// import React, { useDebugValue } from "react";
// import { useSelector, useDispatch } from "react-redux";
// import { IncrementByAmount, increment, decrement,reset } from "../features/counter/counterSlice";

// function Counter(){
//   const Count = useSelector((state)=>state.counter.value)
//   const dispatch = useDispatch()

//   return(
//     <div>
//       <h3>Counter App : {Count}</h3>

//       <button onClick={()=>dispatch(increment())}>increment</button>
//       <button onClick={()=>dispatch(decrement())}>decrement</button>
//       <button onClick={()=>dispatch(reset())}>reset</button>
//       <button onClick={()=>dispatch(IncrementByAmount(5))}>+5</button>
//     </div>
//   )
// }

// export default Counter
