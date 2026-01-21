import { useState } from 'react'
import { useEffect } from 'react'
import './App.css'

function App() {
  const [product,setProduct]=useState([])
  const [loading,setLoading]=useState(true)
  useEffect(
    ()=>{
      fetch("https://fakestoreapi.com/products")
      .then(res=>res.json())
      .then(data=>{
        setProduct(data);
        setLoading(false)
      })
    },[])
       if (loading)return <p>loading...</p>

       return(
        <>
        <div className="products-container">
        {product.map(prdt=>(
          <div key={prdt.id} className="product-card">
            <h3>{prdt.title}</h3>
<p><strong>price: </strong>{prdt.price} dh</p>
<p><strong>description: </strong>{prdt.description}</p>
<p><strong>category: </strong>{prdt.category}</p>
<p><strong>rating: </strong>{prdt.rating.rate}</p>
<img src={prdt.image} alt={prdt.title} width={200}/>
          </div>
        ))}
        </div>
        </>
       )
}
export default App
