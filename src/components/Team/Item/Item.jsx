import React from 'react';

const Item = (props) => {
  return (
    <div className='member'>
        <img src={props.photo} alt="" />
        <h2>{props.name}</h2>
        <p>{props.skill}</p>
    </div>
  )
}

export default Item;