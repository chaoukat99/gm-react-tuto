import React from 'react'
import FruitsContext from './FruitsContext'
import { useContext } from 'react'

function Fruit() {
    const tableau=useContext(FruitsContext);
  return (
    <div>
        <h1>Fruits disponibles</h1>
        <ul>
          {tableau.map((el,i)=><li key={i}>{el}</li>)}
        </ul>
    </div>
  )
}

export default Fruit