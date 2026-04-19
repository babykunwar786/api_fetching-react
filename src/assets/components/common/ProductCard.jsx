import React from 'react'

import Button from 'react-bootstrap/Button';
import Card from 'react-bootstrap/Card';
import { Link } from 'react-router';






export default function ProductCard({ product }) {


  return (
    <>
    
      
        <div className="col-lg-3 col-md-4 col-sm-6" >
          <Card style={{ width: '18rem', margin: '10px' }} >
 <Link to={`/products-details/${product.id}`} onClick={`/products/${product.id}`} >
            <Card.Img variant="danger" src={product.thumbnail} />
            <Card.Body>
              <Card.Title>{product.title}</Card.Title>
              <Button variant="primary">
                Price: ₹{product.price}
              </Button>
              <div class="tag text-dark fs-4">{product.rating}</div>
            </Card.Body>
            </Link>
          </Card>
        </div>

    





    </>
  )
}


