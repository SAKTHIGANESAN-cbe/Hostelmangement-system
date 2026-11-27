import { BrowserRouter, Route, Routes} from "react-router-dom";

import Adminregister from "./pages/admin/register";
import Loginadmin from "./pages/admin/loginadmin";
import Admindashboard from "./pages/admin/admindashboard";
import Register from "./pages/student/register";
import Login from "./pages/student/login";
import Dashboard from "./pages/student/dashboard";


function App() {
  
  return (
  <BrowserRouter>
  <Routes>
  
  <Route path="/admin" element={<Adminregister/>} >
  
  <Route path="loginadmin" element={<Loginadmin/>} />
  <Route path="/admindashboard" element={<Admindashboard/>}/>
  
  </Route>
  

  <Route path="/student" element={<Register/>}>
  <Route path="login" element={<Login/>} />
  <Route path="/dashboard" element={<Dashboard/>}/>
  
  </Route>
  </Routes>
  
  </BrowserRouter>

  
  
 


  );
  

  
}

export default App;