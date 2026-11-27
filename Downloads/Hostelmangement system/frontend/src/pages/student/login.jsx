import { useState } from "react";

function Login()
{

const [logindata,setLogindata] = useState({
   email : "",
   phone : "",
   password : ""


});

  function handlesubmit(e){
   e.preventDefault;
   console.log(logindata);
}   

function handlechange(e){
   e.preventDefault();
     setLogindata({...logindata,
     [e.target.name]:e.target.value
   });
}
return(

   <div>
      
      <h1>HOSTEL MANAGEMTN SYSTEM </h1>
      
   
      <p>Book your room and enjoy</p>
      <form onClick={handlesubmit}>
      <div className="text-center text-black-300 ">Hostel login</div>
      <div className="text-center text-red-300 ">user name email : </div>
      <input type="email"  placeholder="enter email" required value="email" onChange={handlechange}/> 
      <div className="text-center text-red-300 ">enter password  : </div>
      <input type="password" placeholder="enter password" required  value="password"  onChange={handlechange}/>
     <button type="submit" >submit</button> 
      
     </form>
   
   </div>



   );


}

export default Login;