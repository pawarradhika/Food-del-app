import React from 'react'
import { useContext, useState } from 'react'
import './LoginPopup.css'
import { assets } from '../../assets/assets'
import { StoreContext } from '../../context/StoreContext'
import axios from 'axios'

const LoginPopup = ({setShowLogin}) => {

  const {url, setToken, loadCartData} = useContext(StoreContext);

  const [currState, setCurrState] = useState("Login");
const [data, setData] = useState({
  name:"",
  email:"",
  password:""
})
  const [successMessage, setSuccessMessage] = useState("")

const onChangeHandler = (event) => {
  const name = event.target.name;
  const value = event.target.value;
  setData(data => ({...data, [name]:value}))
}

const onLogin = async (event) => {
event.preventDefault();
let newUrl = url;
if (currState === "Login"){
  newUrl += "/api/user/login"
}
else {
  newUrl += "/api/user/register"
}
try {
  const response = await axios.post(newUrl, data);

  if (response.data.success){
    if (currState === "Login"){
      setToken(response.data.token);
      localStorage.setItem("token", response.data.token);
      await loadCartData(response.data.token);
      setShowLogin(false);
    } else {
      // Registration succeeded: keep Sign Up visible and show a confirmation
      setSuccessMessage(response.data.message || "Account created successfully. You may now log in.");
      // clear password field
      setData(prev => ({...prev, password: ""}));
    }
  } else {
    alert(response.data.message);
  }
} catch (error) {
  console.error(error);
  alert(error.response?.data?.message || "Unable to connect to server.");
}
}

  return (
    <div className='login-popup'>
      <form onSubmit={onLogin} className="login-popup-container">
<div className="login-popup-title">
  <h2>{currState}</h2>
  <img onClick={() => setShowLogin(false)} src={assets.cross_icon}/>
</div>
<div className="login-popup-inputs">
 {currState==="Login"?<></>: <input name="name" onChange={onChangeHandler} value={data.name} type='text' minLength={2} placeholder='Enter your name' required/>}
  <input name="email" onChange={onChangeHandler} value={data.email} type="email" placeholder='Enter your email' required/>
  <input name="password" onChange={onChangeHandler} value={data.password} type="password" minLength={currState==="Sign Up" ? 8 : undefined} placeholder='Enter your password' required/>
</div>
<button type='submit'>{currState === "Sign Up" ? "Create Account" : "Login"}</button>
{successMessage && <div className="success-message"><p>{successMessage}</p></div>}
<div className="login-popup-condition">
  <input type="checkbox" required/>
  <p>I agree to the terms and conditions</p>
</div>
{currState==="Login"?<p>Create a new account? <span onClick={() => { setCurrState("Sign Up"); setSuccessMessage(""); }}>Click here</span></p>
:<p>Already have an account? <span onClick={() => { setCurrState("Login"); setSuccessMessage(""); }}>Login here</span></p>
}


      </form>
    </div>
  )
}

export default LoginPopup
