import {useState} from "react";

const Counter = () => {
    const [count, setCount] = useState(0);

    function increment() {
        setCount(previous => previous + 1);
    }

    function decrement() {
        setCount(previous => previous - 1);
    }

    function reset(){
        setCount(0);
    }

    function increaseOnThree(){
        setCount(count + 3)
    }

    let negativeMessage = null;
    if (count < 0) {
        negativeMessage = <p>Negative value!</p>;
    }

    return (
        <div>
            <h2>Count: {count}</h2>
            {negativeMessage}

            <button onClick={increment}>
                Increment
            </button>

            <button onClick={decrement}>
                Decrement
            </button>

            <button onClick={reset}>
                Reset
            </button>

            <button onClick={increaseOnThree}>
                +3
            </button>
        </div>
    );
}

export default Counter;
