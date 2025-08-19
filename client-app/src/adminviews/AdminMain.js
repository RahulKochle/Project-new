import React from "react";
import { Link, Outlet } from "react-router-dom";
import "../index.css"; // Keep this if you have custom CSS

function AdminMain() {
  return (
    <div className="container my-4">
      <div className="bg-secondary text-white p-4 rounded shadow">
        <h2 className="text-center mb-4">Administrator Panel</h2>

        {/* Navigation Links */}
        <nav className="mb-3">
          <ul className="nav justify-content-center">
            <li className="nav-item">
              <Link to="/adminmain/adminlogin" className="nav-link text-white">
                Login
              </Link>
            </li>
            <li className="nav-item">
              <Link to="/adminmain/adminreg" className="nav-link text-white">
                Registration
              </Link>
            </li>
          </ul>
        </nav>

        {/* Nested Routes */}
        <div className="mt-4">
          <Outlet />
        </div>
      </div>
    </div>
  );
}

export default AdminMain;



/*import React from "react";
import{Link,Outlet,Route,Routes} from "react-router-dom";
// import adminpic from "../adminpic.webp";
import "../index.css";
import AdminLogin from "./AdminLogin";
function AdminMain()
{
    return(
        <div>
            <center>
                {/* <img src={adminpic} height={200} width={800}/>}
                <nav>Administrator
                    <ul>
                        <li>
                            <Link to="/adminmain/adminlogin">Login</Link>
                        </li>
                        <li>
                            <Link to="/adminmain/adminreg">Registration</Link>
                        </li>
                    </ul>
                    <Outlet/>  
                     {/* Outlet is used for nesting showing child like home page have so many pages connected with it like state ,city etc. this are childs. }
                </nav>
                {/* <Routes>
                    <Route path="/adminlogin" element={<AdminLogin></AdminLogin>}/>
                </Routes> }
            </center>
        </div>
    );

}export default AdminMain;*/