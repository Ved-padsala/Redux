import { useDispatch, useSelector } from "react-redux";
import { increment, decrement , reset} from "../../redux/slices/counter/counterSlice";

function Counter() {
  const Dispatch = useDispatch();
  const count = useSelector((state) => state.counter.value);
  return (
    <div>
      <h3 className="text-9xl">{count}</h3>
      <button className="py-1 px-4 bg-red-600 text-3xl rounded-3xl" onClick={() => Dispatch(increment())}>increment</button>
      <button className="py-1 px-4 bg-yellow-600 text-3xl rounded-3xl"onClick={() => Dispatch(decrement())}>dicrement</button>
       <button className="py-1 px-4 bg-black text-3xl text-white rounded-3xl"onClick={() => Dispatch(reset())}>reset</button>
    </div>
  );
}

export default Counter;
