import React,{useEffect,useState} from "react";
import ReactDOM from "react-dom/client";
import VenderLogin from "./VenderLogin";
import Product from "../productviews/Product";
function VenderHome(props)
{
    const[vendname,setVendName]=useState();

    useEffect(()=>{
        var obj=JSON.parse(sessionStorage.getItem('vsessionauth'));
        if(obj!=undefined&&obj!=null)
        {
            //alert(obj.username);
            setVendName(obj.vuserfullname);
        } else{
            alert('Vender Session expired');
        }
 },);
    const handleAddProductButton=()=>{
        const root=ReactDOM.createRoot(document.getElementById("root"));
        root.render(<Product data={props.data.vid}></Product>)
    }
    const handleLogOut=()=>{
        sessionStorage.removeItem('vsessionauth');
        alert("vender Session Closed");
        const root=ReactDOM.createRoot(document.getElementById("root"));
        root.render(<VenderLogin/>);
    }
    return(
        <div>
            <p>Current Session Running For {vendname}</p>
            <h4 style={{backgroundColor:"yellow"}}>Vender Home Page</h4>
            <h5>Vender Id {props.data.vid}</h5>
            <h5>Welcome {props.data.vfname}</h5>
            <img src={"http://localhost:9292/vender/getimage/"+props.data.vpicname} height={100} width={100}/>
            <button onClick={handleAddProductButton} className="btn btn-primary">Manage Product</button>
            <button type="submit" className="btn btn-secondary" onClick={handleLogOut}>Logout</button>
        </div>
    );
} export default VenderHome;
