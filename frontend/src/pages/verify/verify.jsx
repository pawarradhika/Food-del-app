import React from "react";
import "./verify.css";
import { useEffect, useContext } from "react";
import { useSearchParams } from "react-router-dom";
import { StoreContext } from "../../context/StoreContext";
import { useNavigate } from "react-router-dom";
import axios from "axios";

const Verify = () => {

<<<<<<< HEAD
  const [searchParams] = useSearchParams();
  const success = searchParams.get("success");
  const orderId = searchParams.get("orderId");
  const {url,token,setCartItems} = useContext(StoreContext)
  const navigate = useNavigate();

  useEffect(() => {
    const verifyPayment = async () => {
      if (!orderId) {
        navigate("/");
        return;
      }
      try {
        const response = await axios.post(url+"/api/order/verify",{success, orderId},
          {headers:{token}}
        );
        if(response.data.success){
          setCartItems({});
          navigate("/myorders");
        }
        else{
          navigate("/");
        }
      } catch (error) {
        console.error("Payment verification failed:", error);
        navigate("/");
      }
    };
    verifyPayment();
  }, [orderId, success, url, token, navigate, setCartItems])
=======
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
>>>>>>> 56275ee57c5dbd5094b58256d7d8528dc74db1f3

  return (
    <div className="verify">
<div className="spinner"></div>
      </div>
  )
}
export default Verify;
