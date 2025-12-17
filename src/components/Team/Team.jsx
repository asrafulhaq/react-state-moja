import React from 'react';
import Item from './Item/Item';
import { teams } from '../../data/team';

const Team = () => {
  return (
    <div className='team'>
        <div className="container">
            
            { teams.length > 0 ?   teams.map((item, index) => {
                return <Item key={index} name={item.name} skill={item.skill} photo={item.photo}  />;
            }) : <h2> No data founds </h2>}

        </div>
    </div>
  )
}

export default Team;