import React,{useEffect,useState} from "react";
import ProductList from "../productviews/ProductList";
import BillByID from "./BillByID";
import ReactDOM from "react-dom/client";
import CustomerLogin from "./CustomerLogin";

function CustomerHome(props)
{
    const[custname,setCustName]=useState();
    const[isshowplist,setIsShowPList]=useState(false);
    const[isshowbill,setIsShowBill]=useState(false);

    useEffect(()=>{
        var obj=JSON.parse(sessionStorage.getItem('sessionauth'));
        if(obj!=undefined&&obj!=null)
        {
            //alert(obj.username);
            setCustName(obj.userfullname);
        }else{
           alert('session expired'); 
        }
    })
    const handleShopingButton=()=>{
        const root=ReactDOM.createRoot(document.getElementById("root"));
        alert("cid="+props.data.cid);
        var cid=props.data.cid;
        root.render(<ProductList data={cid}></ProductList>);
    }
    const handleShowBills=()=>{
        const root=ReactDOM.createRoot(document.getElementById("root"));
        var cid=props.data.cid;
        root.render(<BillByID data={cid}></BillByID>);
    }
    
    const handleLogOut=()=>{
        sessionStorage.removeItem('sessionauth');
        alert("Customer session Closed");
        const root=ReactDOM.createRoot(document.getElementById("root"));
        root.render(<CustomerLogin/>);
    }
    function togleShopping(){
        setIsShowPList((isshowplist)=>!isshowplist);
    }
    function togleBill(){
        setIsShowBill((isshowbill)=>!isshowbill);
    }
    return(
        <div className="container">
            <p>Current session Running for {custname}</p>
            customer Id {props.data.cid}
            <h4 style={{backgroundColor:"yellow"}}>Customer Home Page</h4>
            <div className="form-conatiner">
                <h5>Welcome {props.data.cfname}</h5>
                <img src={"http://localhost:9292/customer/getimage/"+props.data.cpicname} height={100} width={100} style={{borderRadius:50}}/>
                <button type="submit" onClick={togleShopping} className="btn btn-success" style={{marginLeft:20}}>Shoping</button>

                <button type="submit" onClick={togleBill} className="btn btn-primary" style={{marginLeft:20}}>Show Bill</button>
                <button type="submit" onClick={handleLogOut} className="btn btn-primary" style={{marginLeft:20}}>Logout</button>
                {/* Bellow code to show hide product list component */}
                {
                    isshowplist&&
                    <ProductList data={props.data.cid}/>
                }
                {/* bello code to show hide bill component */}
                {
                    isshowbill&&
                    <BillByID data={props.data.cid}/>
                }
                <h4 style={{backgroundColor:"yellow",fontSize:10}}><marquee>www.sabkuchmiltahai.com</marquee></h4>
            </div>
        </div>
    );
}export default CustomerHome;