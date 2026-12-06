import React from "react";
import "./verify.css";
import { useEffect, useContext } from "react";
import { useSearchParams } from "react-router-dom";
import { StoreContext } from "../../context/StoreContext";
import { useNavigate } from "react-router-dom";
import axios from "axios";

const Verify = () => {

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

  return (
    <div className="verify">
<div className="spinner"></div>
      </div>
  )
}
export default Verify;
