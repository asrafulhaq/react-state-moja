import React from 'react';
import { useState } from 'react';


const Todo = () => {

    const [name, setName] = useState('');
    const [msg, setMsg] = useState('');

    const handleInputChange  = (e) => {
        setName(e.target.value);
    }

    const handleMsgValue = () => {
        setMsg(name);
        setName('');
    }

  return (
    <div className='container'>
        <h3>Todos</h3>
        <hr />
        <input type="text" onChange={handleInputChange} value={name}  />
        <button onClick={handleMsgValue}>Send</button>
        <hr />
        <h1>{msg}</h1>
       
    </div>
  )
}

export default Todo;