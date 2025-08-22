import React from 'react'
import Mycontext from '../Mycontext'
import { useContext } from 'react'

function C1() {


    const username=useContext(Mycontext);
  return (
    <h2>c1 Username :{username}  </h2>
  )
}

export default C1