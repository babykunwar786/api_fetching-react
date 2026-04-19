
import axios from 'axios';
import { useEffect, useState } from 'react';
import Button from 'react-bootstrap/Button';
import Container from 'react-bootstrap/Container';
import Form from 'react-bootstrap/Form';
import Nav from 'react-bootstrap/Nav';
import Navbar from 'react-bootstrap/Navbar';
import NavDropdown from 'react-bootstrap/NavDropdown';
import { SiBitcoinsv } from "react-icons/si";
import { Link } from 'react-router';
import { toast, ToastContainer } from 'react-toastify';


function NavScroll() {

const [categories, setCategories] = useState([])

useEffect(()=>{
  axios.get('https://dummyjson.com/products/categories')
.then((result)=>{
  setCategories(result.data)

})
.catch(()=>{
  toast.error('something went wrong')
})
},[])



  return (
    <>
    <ToastContainer/>
    <Navbar expand="lg" className="Navbar">
      <Container >
        <Navbar.Brand href="#" className='fs-1 fw-bold text-light'><SiBitcoinsv /></Navbar.Brand>
        <Navbar.Toggle aria-controls="navbarScroll" />
        <Navbar.Collapse id="navbarScroll">
          <Nav
            className="me-auto my-2 my-lg-0 fs-3  "
            style={{ maxHeight: '100px' }}
            navbarScroll
          >
            <Nav.Link as={Link} to="/" className='fs-5 fw-bold text-light'>Home</Nav.Link>
           
            <NavDropdown title="Link " id="navbarScrollingDropdown"  className='fs-5 fw-bold text-light'>
              <NavDropdown.Item href="#action3" className='fs-5 fw-bold text-primary'>Action</NavDropdown.Item>
              <NavDropdown.Item href="#action4" className='fs-5 fw-bold text-primary'>
                Another action
              </NavDropdown.Item>
              <NavDropdown.Divider />
              <NavDropdown.Item href="#action5" className='fs-5 fw-bold text-primary'>
                Something else here
              </NavDropdown.Item>
            </NavDropdown>
             
              {
              categories.map((v,i)=>{
                return(
                  
                 (i < 4) 
                 ?
                  <Nav.Link as={Link} to={`/products/${v.slug}`} className='fs-5 fw-bold text-light '>
               {v.name}
               </Nav.Link>
               :
               ''
                )
              })
            }
           <Nav.Link as={Link} to='/products' className='fs-5 fw-bold text-light '>
            Product Listing
           </Nav.Link>
           <hr/>
              
          </Nav>
          <Form className="d-flex">
            <Form.Control
              type="search"
              placeholder="Search"
              className="me-2"
              aria-label="Search"
            />
            <Button variant="outline-success">Search</Button>
          </Form>
        </Navbar.Collapse>
      </Container>
    </Navbar>
    </>
  );
}
export default NavScroll;