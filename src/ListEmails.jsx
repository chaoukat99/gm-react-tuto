import { ul } from 'framer-motion/client'
import React from 'react'

function ListEmails() {
    let emails=["test1@gmail.com","test2@gmail.com","test3@gmail.com","test4@gmail.com"]
  return (
   <ul>
    {emails.map((el,i)=>{
      return (<li key={i}>{el}</li>)
    })}
   </ul>
  )
}

export default ListEmails