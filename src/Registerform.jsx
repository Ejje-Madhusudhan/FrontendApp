
import { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

const Registerform = () => {

  const Navigate = useNavigate();
  // const navigateto =()=>{
  //   alert("You have Clicked on submit");
  //   Navigate("/loginpage")
  // }

  const [formData, setFormData] = useState({
    name: "",
    age: "",
    email: "",
    Contact:"",
    address:"",
    password:""
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      await axios.post("http://43.204.234.211:8081/api/register",  formData);
      alert("Data Saved Successfully ");
      Navigate("/loginpage"); 
    } catch (error) {
      alert("Data is not insert");
      console.error(error);
    }
    
  };
  

  return (
    <form onSubmit={handleSubmit}>
      <h2>Register Form</h2>

      <input
        type="text"
        name="name"
        placeholder=" Enter a Name"
        onChange={handleChange}
        required
      /><br />

      <input
        type="number"
        name="age"
        placeholder=" Enter a Age"
        onChange={handleChange}
      /><br />

      <input
        type="email"
        name="email"
        placeholder=" Enter Email"
        onChange={handleChange}
      /><br />

      <input
        type="number"
        name="contact"
        placeholder="Enter contact Number"
        onChange={handleChange}
      /><br />

       <input
        type="text"
        name="Address"
        placeholder=" Enter Address"
        onChange={handleChange}
      /><br />

      <input
        type="text"
        name="password"
        placeholder=" Enter a password"
        onChange={handleChange}
        required
      /><br />
      
      <button type="submit"  >Submit</button>
    </form>
  );
};
export default Registerform;


