import React, { use } from 'react'

function Card() {

let user={
    username:"Salim",
    email:"salim@gmail.com",
    age:20,
    image:"https://gratisography.com/wp-content/uploads/2024/11/gratisography-augmented-reality-800x525.jpg"
}

  return (
    <div className="card" style={{width:"200px"}}>
         <img src={user.image} class="card-img-top" alt="..." />
   <div className="card-body">
    <h5 className="card-title">{user.username}</h5>
    <p className="card-text">Je suis {user.username} j'ai {user.age} ans et mon email est : {user.email}</p>
    <a href="#" className="btn btn-primary">Go somewhere</a>
  </div>
</div>

  )
}

export default Card