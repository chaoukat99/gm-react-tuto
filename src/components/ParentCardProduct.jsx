import React from 'react'
import CardProduct from '../CardProduct';

function ParentCardProduct() {
    const products = [
  {
    id: 1,
    name: "Wireless Mouse",
    price: 19.99,
    category: "Electronics",
    inStock: true,
    image: "https://images.unsplash.com/photo-1587829741301-dc798b83add3"
  },
  {
    id: 2,
    name: "Bluetooth Headphones",
    price: 49.99,
    category: "Electronics",
    inStock: true,
    image: "https://images.unsplash.com/photo-1517841905240-472988babdf9"
  },
  {
    id: 3,
    name: "Mechanical Keyboard",
    price: 89.99,
    category: "Computers",
    inStock: false,
    image: "https://images.unsplash.com/photo-1593642532973-d31b6557fa68"
  },
  {
    id: 4,
    name: "LED Desk Lamp",
    price: 29.99,
    category: "Home & Office",
    inStock: true,
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTErExSR8cValpYVPh2-4U1-TpAa0h5QvrXrA&s"
  },
  {
    id: 5,
    name: "Running Shoes",
    price: 59.99,
    category: "Sportswear",
    inStock: true,
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQLHE0yWwnQRlY8EeksEPbkEOBCvOfXYL8stg&s"
  },
  {
    id: 6,
    name: "Water Bottle",
    price: 14.99,
    category: "Sports",
    inStock: true,
    image: "https://images.unsplash.com/photo-1556817411-31ae72fa3ea0"
  },
  {
    id: 7,
    name: "Backpack",
    price: 39.99,
    category: "Accessories",
    inStock: false,
    image: "https://images.unsplash.com/photo-1598970434795-0c54fe7c0648"
  }
];
  return (
    <div>
        <h1>Products</h1>
         {products.map((el,i)=>{
            return <CardProduct k={i} name={el.name} price={el.price} category={el.category} inStock={el.inStock} image={el.image} />
         })}
    </div>
  )
}

export default ParentCardProduct