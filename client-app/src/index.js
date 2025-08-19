import React from 'react';
import ReactDOM from 'react-dom/client';
//import './index.css';
import App from './App';
import reportWebVitals from './reportWebVitals';
// import ProductCatg from './adminviews/ProductCatg';
// import StateMgt from './adminviews/StateMgt';
// import CityMgt from './adminviews/CityMgt';
// import VenderReg from './venderviews/VenderReg';
// import VenderLogin from './venderviews/VenderLogin';
 //import Product from './productviews/Product';
 //import ProductList from './productviews/ProductList';
//import CustomerReg from './customerviews/CustomerReg';
//import CustomerLogin from './customerviews/CustomerLogin';
// import CustomerMain from './customerviews/CustomerMain';
// import AdminLogin from './adminviews/AdminLogin';
import MainPage from './MainPage';
const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <React.StrictMode>
    {/* <ProductCatg />
    <StateMgt/> */}
    {/* <CityMgt/> */}
     {/* <VenderReg/>
    <VenderLogin/> */}
    {/*<Product/>
    <ProductList/> */}
    {/* <CustomerReg/> */}
    {/* <CustomerLogin/> */}
    {/* <CustomerMain/> */}
    {/* <AdminLogin/> */}
    <MainPage/>
  
  </React.StrictMode>
);

// If you want to start measuring performance in your app, pass a function
// to log results (for example: reportWebVitals(console.log))
// or send to an analytics endpoint. Learn more: https://bit.ly/CRA-vitals
reportWebVitals();

