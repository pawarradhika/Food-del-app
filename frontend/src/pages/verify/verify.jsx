import React from "react";
import "./verify.css";
import { useEffect, useContext } from "react";
import { useSearchParams } from "react-router-dom";
import { StoreContext } from "../../context/StoreContext";
import { useNavigate } from "react-router-dom";
import axios from "axios";

const Verify = () => {

  const [searchParams, setSearchParams] = useSearchParams();
  const success = searchParams.get("success");
  const orderId = searchParams.get("orderId");
  const {url,token} = useContext(StoreContext)
  const navigate = useNavigate();

  const verifyPayment = async () => { 
    const response = await axios.post(url+"/api/order/verify",{success, orderId},
      {headers:{token}}
    );
    if(response.data.success){
      navigate("/myorders");
    }
    else{
      navigate("/")
    }
  }

  useEffect(() => {
    verifyPayment();
  }, [token])

  return (
    <div className="verify">
<div className="spinner"></div>
      </div>
  )
}
export default Verify;
