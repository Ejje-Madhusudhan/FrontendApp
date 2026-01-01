// import { useNavigate } from "react-router-dom";

// const AccountDetails = () => {
//   const navigate = useNavigate();

//   return (
//     <>
//       <button onClick={() => navigate("/personal")}>Personal Details</button>
//       <button onClick={() => navigate("/contact")}>Contact Details</button>
//       <button onClick={() => navigate("/address")}>Address Details</button>
//     </>
//   );
// };

// export default AccountDetails;
import React, { useEffect, useState } from 'react'
import { Navigate, useNavigate } from 'react-router-dom';


const AccountDetails = ({  setShowAccount }) => {

  const [Show,setShow] = useState(false)
const Navigate = useNavigate();

 useEffect(() => {
   
     setShowAccount(false);
  }, []);

  const handleToggle = () => {
    setShow(!Show);
  };
  // Navigate(-1);

  return (
   <div>
     {/* <button
  onClick={() => Navigate(-1)}
  style={{
     background: "none",
      border: "none",
      fontSize: "24px",
      cursor: "pointer",
      color: "red"
  }}
>
  ←
</button> */}
 <button className='home-btn' 
  onClick={() => Navigate("/homepage")}
  
>
  Home
</button>

  <h2>Account Details</h2> 

  <button  onClick={handleToggle}>Your Details</button>

  {Show && (
        <div style={{ marginTop: "10px" }}>
          <button  onClick={() => Navigate("/personaldetails")}>PersonalDetails</button><br/>
          <button onClick={() => Navigate("/contactdetails")}>ContactDetails</button><br/>
          
        </div>
      )}

   </div>
  )
}

export default AccountDetails