// import { useSelector } from "react-redux";
// import { useNavigate } from "react-router-dom";

// const ContactDetails = () => {
//   const user = useSelector(state => state.user.data);
//   const navigate = useNavigate();

//   return (
//     <>
//       <h3>{user.contact}</h3>
//       <button onClick={() => navigate("/account")}>Back</button>
//     </>
//   );
// };

// export default ContactDetails;
import  { useState } from 'react'

import { useSelector } from "react-redux";
import { useNavigate } from 'react-router-dom';

const ContactDetails = () => {
  const [edit, setEdit] = useState(false);
const navigate = useNavigate();

  const user = useSelector(state => state.user.userData);
  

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

      <h3>Contact Details</h3>
      <input value={user.contact} disabled /><br/>

     {!edit && <button onClick={() => setEdit(true)}>Edit</button>}
     <button onClick={() => navigate("/homepage")}>Cancle </button>
    </div>
  );
};

export default ContactDetails;
