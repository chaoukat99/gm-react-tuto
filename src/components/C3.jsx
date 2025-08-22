import React from 'react'
import Mycontext from '../Mycontext'
import { useContext } from 'react'

function C3() {
const user = useContext(Mycontext);
  return (
    <h2>c3 username : {user}</h2>
  )
}

export default C3