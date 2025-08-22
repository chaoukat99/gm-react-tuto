import React from 'react'
import Mycontext from '../Mycontext'
import { useContext } from 'react'


function C2() {
    const username=useContext(Mycontext);
  return (
    <h2> c2 Username : {username}</h2>
  )
}

export default C2