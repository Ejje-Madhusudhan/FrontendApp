
import { useState } from 'react';
import './App.css';
import Demo from './Demo.js';
import Buttons from './Example/Buttons.jsx';

import Navigatereg from './Router/Navigatereg.jsx';
import { ToastContainer } from 'react-toastify';
import "react-toastify/dist/ReactToastify.css";

function App() {

  const [showRegister, setShowRegister] = useState(true);
   const [showLogin, setShowLogin] = useState(true);
   const [showAccount, setShowAccount] = useState(false);
  
// // const navigate = useNavigate();
//   const handleRegister =()=>{
//     alert("you have clicked on register but");
//     // navigate('/register')
//   }
  return (
    <div className="App">
      <header className="App-header">
        
        <Demo />
       
        <Buttons  showRegister={showRegister}  showLogin={showLogin}  showAccount={showAccount}/>
       <Navigatereg  setShowRegister={setShowRegister}
            setShowLogin={setShowLogin} setShowAccount={setShowAccount}/>
      
        <ToastContainer />
       
      </header>
    </div>
   
  );
}
export default App;
