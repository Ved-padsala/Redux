import { useDispatch, useSelector } from "react-redux";
import { increment, decrement , reset} from "../../redux/slices/counter/counterSlice";

function Counter() {
  const Dispatch = useDispatch();
  const count = useSelector((state) => state.counter.value);
  return (
    <div className="text-center">
      <h3 className="text-5xl">{count}</h3>
      <div className="flex gap-2 justify-center">
      <button className="py-1 px-3 bg-red-600 text-3xl rounded-2xl" onClick={() => Dispatch(increment())}>increment</button>
      <button className="py-1 px-3 bg-yellow-600 text-3xl rounded-2xl"onClick={() => Dispatch(decrement())}>dicrement</button>
       <button className="py-1 px-3 bg-black text-3xl text-white rounded-2xl"onClick={() => Dispatch(reset())}>reset</button>
    </div>
    </div>
  );
}

export default Counter;
