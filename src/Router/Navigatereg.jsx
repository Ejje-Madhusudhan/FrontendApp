

import { Routes,Route,  } from 'react-router-dom'
import Registerform from '../Registerform'
import Loginpage from '../Example/Loginpage'
import HomePage from '../Example/HomePage'
import UserDetails from '../Example/Userdeatails'
import AccountDetails from '../pages/AccountDetails'
import ContactDetails from '../pages/ContactDetails'
import PersonalDetails from '../pages/PersonalDetails'

const Navigatereg=( {setShowRegister, setShowLogin ,setShowAccount})=> {
  return (
    
      <Routes>
        {/* <Route path="/home" element={<h2>Welcome Home</h2>} /> */}
       < Route path="/homepage" element={<HomePage />} />
       <Route path="/registerform" element={<Registerform  />} />
      <Route path ="/loginpage" element={<Loginpage  setShowRegister={setShowRegister}
            setShowLogin={setShowLogin}   setShowAccount={setShowAccount}/>}/>
      <Route path ="/userdetails" element={<UserDetails/>}/>
      <Route path ="/AccountDetails" element={<AccountDetails setShowRegister={setShowRegister}
            setShowLogin={setShowLogin} setShowAccount={setShowAccount}/>}/>
      <Route path= "/contactdetails" element={<ContactDetails/>}/>
      <Route path = "/personaldetails" element={<PersonalDetails/>}/>
      </Routes>
    
  )
}

export default Navigatereg