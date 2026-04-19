import axios from 'axios'
import React, { useEffect, useState } from 'react'
import ProductCard from './ProductCard'
import { toast } from 'react-toastify'

export default function Beauty() {

      const [beautyproducts, setBeautyProduct] = useState([])

         useEffect(()=>{
 axios.get('https://dummyjson.com/products/category/beauty')
    .then((result)=>{
        setBeautyProduct(result.data.products)

    })
    .catch(()=>{
        toast.error('something went wrong')
        
    })


 },[])
  return (
    <>
     <div className='container'>
        <div className='row'>
          <div className='ProductListing text-center fs-4 text-primary fw-bold p-3'>Beauty Products</div>
        {
          beautyproducts.map((value,index)=>{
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
