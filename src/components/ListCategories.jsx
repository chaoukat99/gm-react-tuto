import React from 'react'
import products from '../data/ProductsDb'




function ListCategories() {
  
    let categories=products.map((el,i)=>el.category)
  return (

    <div className="col-1">
<h3>Categories</h3>
   
   <div className="card" style={{ width: "18rem" }}>
  <ul className="list-group list-group-flush">
    
    {categories.map((el,i)=>{
        return (
            <li className='list-group-item'>{el}</li>
        )
    })}
     
  </ul>
</div>
 </div>
  )
}

export default ListCategories