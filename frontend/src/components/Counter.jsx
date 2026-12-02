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
        <section className="counter-card">
            <h2>Counter</h2>
            <p className="counter-value" role="status">Count: {count}</p>
            {negativeMessage}

            <div className="counter-actions">
                <button type="button" onClick={increment}>Increment</button>
                <button type="button" onClick={decrement}>Decrement</button>
                <button type="button" onClick={reset}>Reset</button>
                <button type="button" onClick={increaseOnThree}>+3</button>
            </div>

        </section>
    );
}

export default Counter;
