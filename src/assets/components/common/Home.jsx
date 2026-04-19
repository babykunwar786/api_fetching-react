import axios from 'axios'
import React, { useEffect, useState } from 'react'
import { toast } from 'react-toastify'
import ProductCard from './ProductCard'
import NavScroll from './Header'
import Footer from './Footer'
import { Navbar } from 'react-bootstrap'



export default function Home() {

 const [products, setProduct] = useState([])

  const [womenproducts, setWomenProduct] = useState([])
  
   const [kidsproducts, setKidsProduct] = useState([])

     const [skinproducts, setSkinProduct] = useState([])

 useEffect(()=>{
 axios.get('https://dummyjson.com/products/category/mens-shirts?limit=4')
    .then((result)=>{
        setProduct(result.data.products)
    })
    .catch(()=>{
        toast.error('something went wrong') 
    })
 },[])


  useEffect(()=>{
 axios.get('https://dummyjson.com/products/category/tops?limit=4')
    .then((result)=>{
        setWomenProduct(result.data.products)
    })
    .catch(()=>{
        toast.error('something went wrong') 
    })
 },[])



   useEffect(()=>{
 axios.get('https://dummyjson.com/products/category/beauty?limit=4')
    .then((result)=>{
        setKidsProduct(result.data.products)
    })
    .catch(()=>{
        toast.error('something went wrong') 
    })


 },[])


   useEffect(()=>{
 axios.get('https://dummyjson.com/products/category/skin-care?limit=4')
    .then((result)=>{
        setSkinProduct(result.data.products)

    })
    .catch(()=>{
        toast.error('something went wrong')
        
    })
 },[])


  return (
    <>
    

    <div className='container'>
    <div className='row'>
    {
      products.map((value,index)=>{
return(
  

  <ProductCard key={index} product={value} />
)
       

      })
    }
   
</div>
</div>


 <div className='container'>
    <div className='row'>
    {
      womenproducts.map((value,index)=>{
return(
  

  <ProductCard key={index} product={value} />
)
       

      })
    }
   
</div>
</div>
   
<div className='container'>
    <div className='row'>
    {
      kidsproducts.map((value,index)=>{
return(
  

  <ProductCard key={index} product={value} />
)
      })
    }
</div>
</div>
   
    <div className='container'>
    <div className='row'>
    {
      skinproducts.map((value,index)=>{
return(
  

  <ProductCard key={index} product={value} />
)
      })
    }
</div>
</div>






  
    </>
  )
}

