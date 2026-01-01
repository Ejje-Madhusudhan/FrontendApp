// import { useSelector, useDispatch } from "react-redux";
// import { updateUser } from "../redux/userSlice";
// import { useState } from "react";
// import { useNavigate } from "react-router-dom";

// const PersonalDetails = () => {
//   const user = useSelector(state => state.user.data);
//   const dispatch = useDispatch();
//   const navigate = useNavigate();

//   const [edit, setEdit] = useState(false);
//   const [data, setData] = useState({
//     name: user.name,
//     age: user.age,
//     email: user.email
//   });

//   return (
//     <>
//       <input value={data.name} disabled={!edit} />
//       <input value={data.age} disabled={!edit} />
//       <input value={data.email} disabled={!edit} />

//       {!edit && <button onClick={() => setEdit(true)}>Edit</button>}
//       {edit && (
//         <button onClick={() => {
//           dispatch(updateUser(data));
//           setEdit(false);
//         }}>
//           Update
//         </button>
//       )}

//       <button onClick={() => navigate("/account")}>Back</button>
//     </>
//   );
// };

// export default PersonalDetails;
import React, { useEffect, useState } from 'react'
import { useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';

const PersonalDetails = () => { //props = {user}

   const user = useSelector(state => state.user.userData);
const navigate =useNavigate();
  const [edit, setEdit] = useState(false);

  const [formData, setFormData] = useState({
      name: "",
      age: "",
      email: ""
      
    });
    useEffect(() => {
    if (user) {
      setFormData({
        name: user.name || "",
        age: user.age || "",
        email: user.email || "",
        
      });
    }
  }, [user]);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };
  return (
    <div>
      <button
  onClick={() => navigate(-1)}
  style={{
     background: "none",
      border: "none",
      fontSize: "24px",
      cursor: "pointer",
      color: "red"
  }}
>
  ←
</button>

      <h3 >Personal Details</h3>
       <input name="name" value={formData.name}  disabled={!edit} onChange={handleChange} /><br/>
      <input name="age" value={formData.age}   disabled={!edit} onChange={handleChange} /><br/>
      <input name="email" value={formData.email}   disabled={!edit} onChange={handleChange} /> <br/>

     {!edit && <button onClick={() => setEdit(true)}>Edit</button>}
      <button onClick={() => navigate("/homepage")}>Cancle </button>
     {edit && <button >Save</button>}
    </div>
    
  )
}

export default PersonalDetails
