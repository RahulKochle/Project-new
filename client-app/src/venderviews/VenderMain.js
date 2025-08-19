import React from "react";
import { Link, Outlet } from "react-router-dom";
import "../index.css"; // Keep if you use additional custom CSS

function VenderMain() {
  return (
    <div className="container my-4">
      <div className="bg-secondary text-white p-4 rounded shadow">
        <h2 className="text-center mb-4">Vendor Panel</h2>

        {/* Navigation Links */}
        <nav className="mb-3">
          <ul className="nav justify-content-center">
            <li className="nav-item">
              <Link to="/vendermain/venderlogin" className="nav-link text-white">
                Login
              </Link>
            </li>
            <li className="nav-item">
              <Link to="/vendermain/venderreg" className="nav-link text-white">
                Registration
              </Link>
            </li>
          </ul>
        </nav>

        {/* Child components will render here */}
        <div className="mt-4">
          <Outlet />
        </div>
      </div>
    </div>
  );
}

export default VenderMain;




/*import React from "react";
// import venderpic from "../venderpic.jpeg";
import {Link,Outlet} from "react-router-dom";
import "../index.css";

function VenderMain()
{
    return(
            <div>
                <center>
                    {/* <img src={venderpic} height={200} width={800}/>}
                    <nav>Vender
                        
                        <ul>
                            <li>
                                <Link to="/vendermain/venderlogin">Login</Link>
                            </li>
                            <li>
                                <Link to="/vendermain/venderreg">Registration</Link>
                            </li>
                        </ul>
                        <Outlet/>
                    </nav>
                </center>
            </div>
        );
}export default VenderMain;
*/