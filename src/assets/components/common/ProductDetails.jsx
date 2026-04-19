import axios from 'axios'
import React, { useEffect, useState } from 'react'
import { toast } from 'react-toastify'
import ProductCard from './ProductCard'
import { useParams } from 'react-router'


export default function ProductDetails() {

    const [product, setProducts] = useState([])

    const params = useParams()
    useEffect(() => {
        axios.get(`https://dummyjson.com/products/${params.slug}`)
            .then((result) => {
                setProducts(result.data)
            })
            .catch(() => {
                toast.error('something went wrong')
            
            })
    }, [params.slug])



    return (
        <>
            
       <div className="col-lg-3 col-md-4 col-sm-6" >
          <Card style={{ width: '18rem', margin: '10px' }} >
 
            <Card.Img variant="danger" src={product?.thumbnail} />
            <Card.Body>
              <Card.Title>{product?.title}</Card.Title>
              <Button variant="primary">
                Price: ₹{product?.price}
              </Button>
              <div class="tag text-dark fs-4">{product?.rating}</div>
            </Card.Body>
            
          </Card>
        </div>

    
             

        </>
    )
}
