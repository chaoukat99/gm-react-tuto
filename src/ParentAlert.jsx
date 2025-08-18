import { Alert } from 'bootstrap'
import React from 'react'
import Alert2 from './Alert2'

function ParentAlert() {

    let messages=[
        "This is Alert 1",
        "This is Alert 2",
        "This is Alert 3",
        "This is Alert 4",
        "this is alert 5"
    ]
  return (
    <div>
        <h1>Alert Space area</h1>
        {
            messages.map((el,i)=>{
                return <Alert2 key={i}   message={el}/>
            })
        }
    </div>
  )
}

export default ParentAlert