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
  const checkdata = loaction.state;  // ! to check data from register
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
      <div className="min-h-screen flex items-center justify-center bg-slate-100 px-4 py-8" > 
         <div className="w-full max-w-md bg-white rounded-xl shadow-md border border-slate-200 p-6 sm:p-8">
      
      <h1 className="text-2xl font-bold text-center text-slate-800 " >HOSTEL MANAGEMTN SYSTEM </h1>
      
   
      <p className="text-sm text-center text-slate-500 mt-1 mb-6" >Book your room and enjoy</p>
      <form onSubmit={handlesubmit}> 

      {/* <div className="text-base font-semibold text-center text-slate-700" >Hostel login</div> */}
      {/* <div className="text-center text-red-300 ">user name email : </div>
      */}
      {/*//! email :*/}
       <input type="email" name="email" placeholder="enter email" required 
       className="w-full px-3.5 py-2.5 text-sm text-slate-900 bg-slate-50 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition"
       value={logindata.email} onChange={handlechange}/> 

      {/*//! password :*/}
      { /*<div className="text-center text-red-300 ">enter password  : </div> */}
      <input type="password" name="password" placeholder="enter password" required 
      className="w-full px-3.5 py-2.5 text-sm text-slate-900 bg-slate-50 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition"

      value={logindata.password} onChange={handlechange}/>
      {/*//! button l :*/}
     <button type="submit"
     className="w-full py-2.5 px-4 bg-indigo-600 hover:bg-indigo-700  text-white font-semibold text-sm rounded-lg shadow-sm transition cursor-pointer mt-2" >submit</button> 
      
     </form>
   

   </div>
   </div>
   </div>



   );


}

export default Login;