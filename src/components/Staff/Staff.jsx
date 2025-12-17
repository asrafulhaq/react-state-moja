import React from 'react';
import { useState } from 'react';

const Staff = () => {

  const [title, setTitle] = useState('');
  const [input, setInput] = useState('');

  const handleInputValue = (e) => {
    setInput(e.target.value);
  }

  const handleTitleValue = () => {
    setTitle(input);
    setInput('');
  }

  return (
    <div className='container'>
      <input type="text" value={input} placeholder='First Name' onChange={handleInputValue} />
      <input type="text" value={input} placeholder='Last Name' onChange={handleInputValue} />
      <button onClick={handleTitleValue}>Send</button>
      <hr />
      <h2>{title}</h2>
    </div>
  )
}

export default Staff;