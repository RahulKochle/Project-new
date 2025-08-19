import React from "react";
import { BrowserRouter as Router, Link, Routes, Route } from "react-router-dom";
import CustomerMain from "./customerviews/CustomerMain";
import VenderMain from "./venderviews/VenderMain";
import AdminMain from "./adminviews/AdminMain";
import AdminLogin from "./adminviews/AdminLogin";
import AdminReg from "./adminviews/AdminReg";
import CustomerLogin from "./customerviews/CustomerLogin";
import CustomerReg from "./customerviews/CustomerReg";
import VenderLogin from "./venderviews/VenderLogin";
import VenderReg from "./venderviews/VenderReg";
import AdminHome from "./adminviews/AdminHome";
import mainpic from "./mainpic.jpg";

function MainPage() {
  return (
    <div className="bg-dark text-light min-vh-100">
      <Router>
        {/* Header Image */}
        <div className="text-center">
          <img src={mainpic} alt="Main Banner" className="img-fluid" style={{ maxHeight: "300px", width: "100%" }} />
        </div>

        {/* Navbar */}
        <nav className="navbar navbar-expand-lg navbar-dark bg-secondary px-4">
          <div className="container-fluid">
            <a className="navbar-brand" href="/">🛒 eShop Portal</a>
            <div className="collapse navbar-collapse">
              <ul className="navbar-nav ms-auto d-flex flex-row gap-3">
                <li className="nav-item">
                  <Link className="nav-link" to="/adminmain">Admin</Link>
                </li>
                <li className="nav-item">
                  <Link className="nav-link" to="/customermain">Customer</Link>
                </li>
                <li className="nav-item">
                  <Link className="nav-link" to="/vendermain">Vendor</Link>
                </li>
              </ul>
            </div>
          </div>
        </nav>

        {/* Routing */}
        <div className="container py-4">
          <Routes>
            <Route path="/adminmain" element={<AdminMain />}>
              <Route path="adminlogin" element={<AdminLogin />} />
              <Route path="adminhome" element={<AdminHome />} />
              <Route path="adminreg" element={<AdminReg />} />
            </Route>

            <Route path="/customermain" element={<CustomerMain />}>
              <Route path="customerlogin" element={<CustomerLogin />} />
              <Route path="customerreg" element={<CustomerReg />} />
            </Route>

            <Route path="/vendermain" element={<VenderMain />}>
              <Route path="venderlogin" element={<VenderLogin />} />
              <Route path="venderreg" element={<VenderReg />} />
            </Route>
          </Routes>
        </div>

        {/* Footer */}
        <footer className="bg-secondary text-center text-white py-3 mt-auto">
          © 2025 eShop. All rights reserved.
        </footer>
      </Router>
    </div>
  );
}

export default MainPage;


/*
import React from "react";
import { BrowserRouter as Router,Link,Routes,Route } from "react-router-dom";
import CustomerMain from "./customerviews/CustomerMain";
import VenderMain from "./venderviews/VenderMain";
import AdminMain from "./adminviews/AdminMain";
import AdminLogin from "./adminviews/AdminLogin";
import AdminReg from "./adminviews/AdminReg";

import CustomerLogin from "./customerviews/CustomerLogin";
import CustomerReg from "./customerviews/CustomerReg";
import VenderLogin from "./venderviews/VenderLogin";
import VenderReg from "./venderviews/VenderReg";
//import "./index.css";
import AdminHome from "./adminviews/AdminHome";
import mainpic from "./mainpic.jpg";

function MainPage()
{
    return(
        <div className="App">
            <center>
                <img src={mainpic} height={300} width={1200}></img>
                <Router>
                    <nav>
                        <Link to="adminmain">Admin</Link><span></span>
                        <Link to="customermain">Customer</Link><span></span>
                        <Link to="vendermain">Vender</Link>
                    </nav>
                    <Routes>
                        <Route path="/adminmain" element={<AdminMain/>}>
                        <Route path="adminlogin" element={<AdminLogin/>}>
                        <Route path="adminhome" element={<AdminHome/>}></Route>
                        </Route>
                        < Route path="adminreg" element={<AdminReg/>}/>
                        </Route>
                        <Route path="/customermain" element={<CustomerMain/>}>
                        <Route path="customerlogin" element={<CustomerLogin/>}/>
                        <Route path="customerreg" element={<CustomerReg/>}/>
                        </Route>
                         <Route path="/vendermain" element={<VenderMain/>}>
                         <Route path="venderlogin" element={<VenderLogin/>}/>
                         <Route path="venderreg" element={<VenderReg/>}/>
                         </Route>
                         
                    </Routes>
                </Router>
            </center>
        </div>
    );
}export default MainPage;*/
