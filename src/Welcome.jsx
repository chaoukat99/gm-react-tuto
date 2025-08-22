import React from 'react'
import AuthContext from './AuthContext'
import { useContext } from 'react'

function Welcome() {

   const user=useContext(AuthContext);

console.log(user)
  return (
    <>
    <h1>Welcome {user.name} </h1>
    <h2>Email : {user.email}</h2>
    <h2>Password : {user.password}</h2>
    </>
  )
}

export default Welcome