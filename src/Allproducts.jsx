import React, { useState,useEffect } from 'react'

const Allproducts = () => {
    let [products,setProducts]=useState([])
    async function fetchData() {
        let response=await fetch("https://fakestoreapi.com/products")
        let data=await response.json()
        console.log(data);
        setProducts(data)    
    }
    useEffect(() => {
        fetchData()
    }, []);           
  return (
    <div>
        <h1 style={{textAlign:"center",margin:"20px",fontWeight:800,fontSize:"30px"}}>All products</h1>
    <main style={{display:"flex",flexWrap:"wrap",justifyContent:"space-evenly",gap:"20px"}}>
    {products.map((value)=>{
        console.log(value);
        return(
            <section key={value.id} style={{border:"2px solid black",borderRadius:"10px",width:"300px",display:"flex",flexDirection:"column",alignItems:"center",padding:"5px"}}>
            <img src={value.image} alt="" style={{height:"200px",width:"200px"}} />
            <p><b>{value.title.length>30?value.title.slice(0,30)+"...":value.title}</b></p>
            <p><b>Category :</b>{value.category}</p>
            <p><b>Description:</b>{value.description.length>150?value.description.slice(1,150)+"...":value.description}</p>
            <p><b>Price :</b>${value.price}</p>
            <p><b>rating</b>-{value.rating.rate}<b>   count</b>-{value.rating.count}</p>
          
            </section>
        )
    })}
    </main>
    </div>
  )
}

export default Allproducts