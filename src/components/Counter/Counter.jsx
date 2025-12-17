import React from 'react';
import { useState } from 'react';

const Counter = () => {

    const [count, setCount] = useState(0);

    const handleCountInc = () => {
        setCount(count + 1);
    }

    const handleCountDec = () => {
        setCount(count - 1);
    }

  return (
    <div className='container'>
        <h1>{count}</h1>
        <hr />
        <button onClick={ handleCountDec }>--</button>
        <button onClick={handleCountInc} >++</button>
    </div>
  )
}

export default Counter;