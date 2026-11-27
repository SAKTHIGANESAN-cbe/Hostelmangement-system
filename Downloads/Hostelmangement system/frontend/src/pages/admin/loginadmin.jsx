import { useState } from "react";
import { Form, useLocation, useNavigate } from "react-router-dom";





function Loginadmin() {
  const navigate = useNavigate();
  const location = useLocation();
   const [logindata,setLogindata] = useState({

    email :"",
    phone :"",
    password:""
});
function handlesubmit(e){
    e.preventDefault();
    const checkdata = location.state;
    if(logindata.email===checkdata?.email && logindata.password===checkdata?.password){
        console.log("success login .. sccess");
        navigate("/dashboard",

            {
                state:logindata
            }
        );
    }


console.log(logindata),"printed data successfully";


};

function handlechange(e){
e.preventDefault();
setLogindata({
    ...logindata,
    [e.target.name]:e.target.value,
});
  



}


    return (  


        <div>

                <div>ADMIN LOGIN</div>

            <Form onSubmit={handlesubmit}> 
                <input type="email" placeholder="email" value={email} onChange={handlechange}  />
                <input type="tel" placeholder="phone" value={phone} onChange={handlechange}  />
                <input type="password" placeholder="password" value={password} onChange={handlechange}  />
                <button type="submit">Submit   ...</button>

                
            </Form>
        </div>
    );
}

export default Loginadmin;