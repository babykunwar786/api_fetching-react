import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './assets/css/style.css'
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min.js';


import Home from './assets/components/common/Home'
import { BrowserRouter, Route, Routes } from 'react-router';
import ProductListing from './assets/components/common/Productlisting';
import Beauty from './assets/components/common/Beauty';
import CommonLayout from './assets/components/common/CommonLayout';
import ProductCard from './assets/components/common/ProductCard';
import ProductDetails from './assets/components/common/productDetails';



createRoot(document.getElementById('root')).render(
  <>

    <BrowserRouter>
      <Routes>
        <Route  element={<CommonLayout />}>
          <Route path="/" element={<Home />} />
          <Route path='products/:slug?' element={<ProductListing />} />
          <Route path="products-details/:slug?" element={<ProductDetails />} />

          </Route>
      </Routes>
    </BrowserRouter>











  </>,
)
