import React, { useEffect, useState } from 'react'
import './App.css'

const App = () => {
  const [product, setProduct] = useState([]);
  const [filter, setFilter] = useState("all");

  useEffect(() => {
    fetch('https://fakestoreapi.com/products')
      .then(response => response.json())
      .then(data => setProduct(data));
  }, [])

  return (
    <>
      <select onChange={(e) => setFilter(e.target.value)}>
        <option value="all">All</option>
        <option value="men's clothing">Men's Clothing</option>
        <option value="women's clothing">Women's Clothing</option>
        <option value="jewelery">Jewellery</option>
        <option value="electronics">Electronics</option>
      </select>

      <div className='grid'>
        {
          product
            .filter((item) => filter === "all" || item.category === filter)
            .map((item) => (
              <div className='card' key={item.id}>
                <h3>{item.title}</h3>
                <img src={item.image} alt={item.title} />
                <p>${item.price}</p>
              </div>
            ))
        }
      </div>
    </>
  )
}

export default App