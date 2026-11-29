import { BrowserRouter, Route, Routes} from "react-router-dom";

import Adminregister from "./pages/admin/adminregister";
import Loginadmin from "./pages/admin/loginadmin";
import Admindashboard from "./pages/admin/admindashboard";
import Register from "./pages/student/register";
import Login from "./pages/student/login";
import Dashboard from "./pages/student/dashboard";


function App() {
  
  return (
  <BrowserRouter>
  <Routes>
  
         <Route path="/admin" element={<Adminregister/>} />
         <Route path="/admin/loginadmin" element={<Loginadmin/>}/>
         <Route path="/admin/admindashboard" element={<Admindashboard/>}/>
  

          <Route path="/" element={<Register/>} />

  
  <Route path="login" element={<Login/>} />
         
  <Route path="/student/register" element={<Register/>} />
  <Route path="/student/login" element={<Login/>} />
  <Route path="/student/dashboard" element={<Dashboard/>} />
  </Routes>
  
  </BrowserRouter>

  
  
 


  );
  

  
}

export default App;