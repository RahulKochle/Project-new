import React,{useState,useEffect} from "react";
import axios from "axios";

function CustomerMgt()
{
    const[customerlist,setCustomerList]=useState([]);
    useEffect(()=>{
        axios.get("http://localhost:9292/customer/getcustomercount").then((res)=>{
            setCustomerList(res.data);
        }).catch((err)=>{
            alert(err);
        })
    },[]);

    const handleActiveButton=(cid)=>{
        var email="";
        axios.get("http://localhost:9292/customer/getcustomerdetails/"+cid).then((res)=>{
            email=res.data.CEmail;
            alert("Customer email="+email);

            var newstatus="Active";
            axios.put("http://localhost:9292/customer/customermanage/"+cid+"/"+newstatus).then((res)=>{
                alert(res.data);
                var mailto=email;
                var subject="Login Activation";
                var message="Your Id is Successfully Activated By Admin now You Can Login"

                axios.post("http://localhost:9292/emailactivation/sendemails/"+mailto+"/"+subject+"/"+message).then((res)=>{
                    alert(res.data);
                }).catch((err)=>{
                    alert(err);
                })
            }).catch((err)=>{
                alert(err);
            })
        }).catch((err)=>{
            alert(err);
        })
    }
        const handleInactiveButton=(cid)=>{
        var email="";
        axios.get("http://localhost:9292/customer/getcustomerdetails/"+cid).then((res)=>{
            email=res.data.CEmail;
            alert("Customer email="+email);

            var newstatus="Inactive";
            axios.put("http://localhost:9292/customer/customermanage/"+cid+"/"+newstatus).then((res)=>{
                alert(res.data);
                var mailto=email;
                var subject="Login Deactivation";
                var message="Your Id is Successfully Deactivated By Admin now You Can Not Login"

                axios.post("http://localhost:9292/emailactivation/sendemails/"+mailto+"/"+subject+"/"+message).then((res)=>{
                    alert(res.data);
                }).catch((err)=>{
                    alert(err);
                })
            }).catch((err)=>{
                alert(err);
            })
        }).catch((err)=>{
            alert(err);
        })
    }
    return(
        <div className="container">
            <center>
                <h4 style={{backgroundColor:" rgb(120, 106, 133)",color:"black"}}>Customer List</h4>
                <div className="form-container">
                    <table border={1}>
                        <tr>
                            <th>Customer Id</th>
                            <th>Customer Name</th>
                            <th>Status</th>
                            <th></th>
                            <th></th>
                        </tr>
                        {
                            customerlist.map((item)=>(
                                <tr>
                                    <td>{item.Cid}</td>
                                    <td>{item.CustomerName}</td>
                                    <td>{item.Status}</td>
                                    <td>
                                        <button type="submit" onClick={()=>handleActiveButton(item.Cid)}>Active</button>
                                    </td>
                                    <td>
                                        <button type="submit" onClick={()=>handleInactiveButton(item.Cid)}>Inactive</button>
                                    </td>
                                </tr>
                            ))
                        }
                    </table>
                </div>
            </center>
        </div>
    );
}export default CustomerMgt;