
import { useEffect, useState } from "react";
import axios from "axios";
import { Navigate, useNavigate } from "react-router-dom";
import HomePage from "./HomePage";
import AccountDetails from "../pages/AccountDetails";
import { useSelector } from "react-redux";


const UserDetails = () => { // props = {user}
 
const navigate = useNavigate();

 const user = useSelector(state => state.user.userData);
  const [edit, setEdit] = useState(false);

  const [formData, setFormData] = useState({
    name: "",
    age: "",
    email: "",
    contact: "",
    address: ""
  });
  useEffect(() => {
  if (user) {
    setFormData({
      name: user.name || "",
      age: user.age || "",
      email: user.email || "",
      contact: user.contact || "",
      address: user.address || ""
    });
  }
}, [user]);

 if (!user) {
    return <h3>Loading user details...</h3>;
  }

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };
;

  const saveData = async () => {
    try {
      await axios.patch(
        `http://43.204.234.211:8081/api/users/${user.id}`,
        formData
      );
      alert("Updated Successfully");
      setEdit(false);
    } catch (error) {
      alert("Update Failed");
    }
  };

  return (
    <div>
    
      <h2>User Details</h2>
      <h4>Incase If want to Edit  your Details then Do it </h4>

      <input name="name" value={formData.name}  disabled={!edit} onChange={handleChange} /><br/>
      <input name="age" value={formData.age}   disabled={!edit} onChange={handleChange} /><br/>
      <input name="email" value={formData.email}   disabled={!edit} onChange={handleChange} /><br/>
      <input name="contact" value={formData.contact}  disabled={!edit} onChange={handleChange} /><br/>
      {/* <input name="address" value={formData.address}   disabled={!edit} onChange={handleChange} /><br/> */}

      {!edit && <button onClick={() => setEdit(true)}>Edit</button>}
      <button onClick={() => navigate("/homepage") }   > Cancle </button>
      {edit && <button onClick={saveData}>Save</button>}
    </div>
  );
};

export default UserDetails;
