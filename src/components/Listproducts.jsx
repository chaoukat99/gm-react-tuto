import React from 'react'
import products from '../data/ProductsDb'

import Swal from 'sweetalert2'

function Listproducts() {




      function displayAlert(element){
          Swal.fire({
            title:`Vous avez Commander le produits :<b style='color:green'> ${element.name}</b>`,
            timer:1500,
            showConfirmButton:false
          })
      }


  return (
    <div  className='col-9 d-flex justify-content-center flex-wrap gap-3'>
         {/* List Products  */}

         <Child tab={products}/>
        {products.map((el,i)=>{
            return (
            
            <div className="card" style={{ width: "18rem" }} key={i}>
                <img src={el.image} className="card-img-top" alt="..." height={"200px"} />
                <div className="card-body">
                     <h5 className="card-title">{el.name}</h5>
                     <p className="card-text">
                        <b>Categorie : {el.category}</b>
                        <br />
                       <b>Price :  {el.price}  $</b>
                       <br />
                       <b>{el.inStock?<span style={{color:"green"}}>In Stock</span>:<span style={{color:"red"}}>Out of  Stock</span>}</b>
                     </p>
                     <button href="#"  disabled={!el.inStock} className={el.inStock?"btn btn-success":"btn btn-danger disable"}
                     onClick={()=>displayAlert(el)}
                     >
                        Order 
                     </button>
                  </div>
</div>


)
        })}
    </div>
  )
}

export default Listproducts