import { useState } from 'react';

function Counter() {
    let [counter, updatennumber] = useState(0);

    let increment = () => updatennumber(counter + 1);
    function decrement()// => updatennumber(counter - 1);
    {
        let number = counter - 1;
        updatennumber(counter);
    }
    
    return (
        <div>
            <h2>Counter: {counter}</h2>
            <button onClick={decrement}>-</button>
            <button onClick={increment}>+</button>
        </div>
    );
}

export default Counter;