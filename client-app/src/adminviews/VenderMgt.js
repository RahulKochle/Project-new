import React,{useState,useEffect} from "react";
import axios from "axios";
function VenderMgt()
{
    const[venderlist,setVenderList]=useState([]);

    useEffect(()=>{
        axios.get("http://localhost:9292/vender/getvendercount").then((res)=>{
            setVenderList(res.data);
        }).catch((err)=>{
            alert(err);
        })
    },[]);

    const handleActiveButton=(vid)=>{
        var newstatus="Active";
        axios.put("http://localhost:9292/vender/vendermanage/"+vid+"/"+newstatus).then((res)=>{
            alert(res.data);
        }).catch((err)=>{
            alert(err);
        })
    }
    return(
        <div className="container">
            <center>
                <h4 style={{backgroundColor:" rgb(120, 106, 133)",color:"black"}}>Vender List</h4>
                <div className="form-container">
                    <table border={1}>
                        <tr>
                            <th>VId</th>
                            <th>Vender Name</th>
                            <th>Status</th>
                            <th></th>
                            <th></th>
                        </tr>
                        {
                            venderlist.map((item)=>(
                                <tr>
                                    <td>{item.Vid}</td>
                                    <td>{item.VenderName}</td>
                                    <td>{item.Status}</td>
                                    <td>
                                        <button type="submit" onClick={()=>handleActiveButton(item.Vid)}>Active</button>
                                    </td>
                                    <td>
                                        <button type="submit" onClick={()=>handleActiveButton(item.Vid)}>Inactive</button>
                                    </td>
                                </tr>
                            ))
                        }
                    </table>
                </div>
            </center>
        </div>
    );
}export default VenderMgt;