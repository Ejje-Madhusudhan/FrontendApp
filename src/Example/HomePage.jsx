
import { useLocation } from "react-router-dom";
import Userdetails from '../Example/Userdeatails'
import { useEffect, useState } from "react";
import { useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";


const HomePage = () => {

  // const location = useLocation();
   const navigate = useNavigate();
  
  // const [user, setUser] = useState(null);
   const user = useSelector((state) => state.user.userData);

 
  // useEffect(() => {
  //   if (location.state) {
  //     setUser(location.state);   
  //   }
  // }, [location.state]);

const handleAccountDetails = () =>{
  alert("you clicked on account details button")
   navigate("/userdetails") ;
}
const handlePersonDetails = () =>{
  alert("you clicked on personal details button")
  navigate("/PersonalDetails") ;
}
const handleAddressDetails = () =>{
  alert("you clicked on address details button")
  //  navigate("/userdetails") ;
}
  
  
//  console.log("HomePage user:", user);

  if (!user) {
    return  <h2>Welcome home</h2>;
  }

  return (
    <div>
      
      <h2>Welcome {user.name}</h2>
      <button onClick={handleAccountDetails}>Your Details</button>
      <div>
       <button onClick={handlePersonDetails}>Personal Details</button>
       </div>
        <button onClick={handleAddressDetails}>Address Details</button>
        <button className="btn-left" onClick={()=> navigate("/AccountDetails")}>AccountDetails</button>
     {/* <Userdetails user={user} /> */}
    </div>
  );
};

export default HomePage;
