import React from 'react';
import { useState } from 'react';

const DJ = () => {

    const [bg, setBg] = useState('red');

    const handleBgTomato = () => {
        setBg('tomato');
    }

    const handleBgBlue = () => {
        setBg('blue');
    }

    const handleBgGreen = () => {
        setBg('green');
    }

  return (
    <div style={{ backgroundColor: bg }} className='dj'>
        <div className="container">
            <button onClick={handleBgTomato}>red</button>
            <button onClick={handleBgGreen}>green</button>
            <button onClick={handleBgBlue}>blue</button>
            <button onClick={handleBgTomato}>toamto</button>
        </div>
    </div>
  )
}

export default DJ;