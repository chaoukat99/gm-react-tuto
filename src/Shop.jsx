import React from 'react'
import Menu from './Menu'
import Listproducts from './components/Listproducts'
import ListCategories from './components/ListCategories'
function Shop() {
  return (
    <>
      <Menu/>
      <h2 className='text-center'>List of Products</h2>
      <div className="row">
        <Listproducts/>
        <ListCategories/>
      </div>
    </>
  )
}

export default Shop