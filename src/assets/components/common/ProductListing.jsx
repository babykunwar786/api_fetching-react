import axios from 'axios'
import React, { useEffect, useState } from 'react'
import { toast } from 'react-toastify'
import NavScroll from './Header'
import Footer from './Footer'
import ProductCard from './ProductCard'
import { useParams } from 'react-router'

export default function ProductListing() {

  const [products, setProduct] = useState([])
  const [url, setUrl] = useState('https://dummyjson.com/products');


  const params = useParams();
  useEffect(() => {
    
    if (params.slug == undefined) {
      setUrl('https://dummyjson.com/products')
    } else {
      setUrl('https://dummyjson.com/products/category/' + params.slug)
    }
  }, [params])



  useEffect(() => {
    axios.get(url)
      .then((result) => {
        setProduct(result.data.products)
      })
      .catch(() => {
        toast.error('something went wrong')
      })
  }, [url])


  return (
    <>

      <div className='container'>
        <div className='row'>
          <div className='ProductListing text-center fs-4 text-primary fw-bold p-3'>Product Listing</div>
          {
            products.map((value, index) => {
              return (
                <ProductCard key={index} product={value} />
              )
            })
          }

        </div>
      </div>






    </>
  )
}

