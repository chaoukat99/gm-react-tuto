import React from 'react'

function CardProduct(props) {
  return (
     <div className="card" style={{ width: "18rem" }} key={props.k}>
                <img src={props.image} className="card-img-top" alt="..." height={"200px"} />
                <div className="card-body">
                     <h5 className="card-title">{props.name}</h5>
                     <p className="card-text">
                        <b>Categorie : {props.category}</b>
                        <br />
                       <b>Price :  {props.price}  $</b>
                       <br />
                       <b>{props.inStock?<span style={{color:"green"}}>In Stock</span>:<span style={{color:"red"}}>Out of  Stock</span>}</b>
                     </p>
                     <button href="#"  disabled={!props.inStock} className={props.inStock?"btn btn-success":"btn btn-danger disable"}
                
                     >
                        Order 
                     </button>
                  </div>
</div>
  )
}

export default CardProduct