import React from "react"
import { useState, useEffect } from 'react'

function Produits() {
const [prods, setProduits]= useState([])
useEffect(()=>{
    fetch('https://fakestoreapi.com/products')
    .then((res)=>res.json()
    .then((data)=>setProduits(data)))
},[])

return(
    <div>
        <ul>
            {prods.map((prod)=>
                ( <li> {prod.title} </li>))}
        </ul>
    </div>
)
}


export default Produits
