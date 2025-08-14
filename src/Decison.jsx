import React from 'react'
import "./Decision.css"
import Adulte from './Adulte'
import Mieneur from './Mieneur'
function Decison() {
    let age=20;
  return (
    <>
    <h1>Vous etes : {age>18?<Adulte name="sdjhjs"/>:<Mieneur/>} </h1>
     <img src="./images/image.png" />
  

    </>
  )
}

export default Decison