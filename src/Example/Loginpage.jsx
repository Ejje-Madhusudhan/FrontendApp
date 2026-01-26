
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import { useDispatch } from "react-redux";
import { setUserData } from "../Redux/UserSlice";
import {   toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
const Loginpage = ({ setShowRegister,  setShowLogin,  setShowAccount }) => {
    const navigate = useNavigate();
    const dispatch = useDispatch(); 
    const showMessage = () => {
    toast.success("Login successful!");
  };

     useEffect(() => {
      setShowRegister(true); // hide register
      setShowLogin(false);
         setShowAccount(false);
  }, []); 
    
    const [Data ,setData ] = useState({
         name: "",
         password:""  
    });
    const  handleChange =(e)=>{
        setData(
             { ...Data, [e.target.name]: e.target.value }
        )
    }
    const handleSubmit = async (e) => {
    e.preventDefault();

      try {
      const res = await axios.post("http://43.204.234.211:8081/api/login", Data);
      // alert("Login Successful");
      // toast.success("Data saved successfully!");
        setShowRegister(false);
        setShowLogin(false); 
        setShowAccount(false);
        dispatch(setUserData(res.data));
      //  localStorage.setItem("user", JSON.stringify(res.data));
      //  dispatch(hideHeaderButtons());
      navigate("/homepage") ;
    } catch (error) {
      alert("Name or Password does not match ❌");
    }
    }
  return (
     
   <form onSubmit={handleSubmit}>
     <h1> Welcome to Login Page </h1>
    <input type = "text" name = "name" placeholder='Enter user Name ' onChange={handleChange} required /><br/>
    <input type = "text" name = "password" placeholder='Enter user password' onChange={handleChange} required/><br/>

    <button type='submit' onClick={showMessage} > Enter </button>

   </form>
  )
}

export default Loginpage