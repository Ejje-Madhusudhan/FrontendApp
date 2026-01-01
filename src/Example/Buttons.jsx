import { useState } from "react";
import { useNavigate } from "react-router-dom";

const Buttons=({ showRegister,showLogin ,showAccount  })=>{
  const navigate = useNavigate();

  // const [showRegister, setShowRegister] = useState(true);
  
  
 return(
<div >

    {showAccount && (
        <button className="btn-left" onClick={() => navigate("/accountdetails")}>
          Account Details
        </button>
      )}
    <div className="right-buttons">
      
         
     {showRegister && (
        <button className="btn" onClick={() => navigate("/registerform")}>
          Register
        </button>
      )}
         {showLogin && (
        <button onClick={() => navigate("/loginpage")}>
          Login
        </button>
      )}
         
        </div>



</div>
 )
} 
export default Buttons