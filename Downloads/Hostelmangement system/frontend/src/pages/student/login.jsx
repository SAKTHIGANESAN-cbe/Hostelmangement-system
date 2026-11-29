import { useState } from "react";
import { useLocation, useNavigate } from "react-router";


function Login()
{

const [logindata,setLogindata] = useState({
   email : "",
   phone : "",
   password : ""


});
const navigate = useNavigate();
const loaction = useLocation();
function handlesubmit(e){
   e.preventDefault();
  const checkdata = loaction.state;
  if(logindata.email===checkdata?.email && logindata.password===checkdata?.password){
   navigate("/student/dashboard",
      {
         state: logindata,
      }
   );
  };
  
   console.log(logindata);
}   

function handlechange(e){
     setLogindata({...logindata,
     [e.target.name]:e.target.value
   });
}
return(

   <div>
      
      <h1>HOSTEL MANAGEMTN SYSTEM </h1>
      
   
      <p>Book your room and enjoy</p>
      <form onSubmit={handlesubmit}>
      <div className="text-center text-black-300 ">Hostel login</div>
      <div className="text-center text-red-300 ">user name email : </div>
      <input type="email" name="email" placeholder="enter email" required value={logindata.email} onChange={handlechange}/> 
      <div className="text-center text-red-300 ">enter password  : </div>
      <input type="password" name="password" placeholder="enter password" required value={logindata.password} onChange={handlechange}/>
     <button type="submit" >submit</button> 
      
     </form>
   
   </div>



   );


}

export default Login;