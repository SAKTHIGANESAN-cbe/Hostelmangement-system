import { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";





function Loginadmin() {
  const navigate = useNavigate();
  const location = useLocation();
  const [logindata,setLogindata] = useState({
    email: "",
    phone: "",
    password: ""
  });

  function handlesubmit(e){
    e.preventDefault();
    const checkdata = location.state;
    if(logindata.email === checkdata?.email && logindata.password === checkdata?.password){
        console.log("success login");
        navigate("/admin/admindashboard", { state: logindata });
    }
    console.log(logindata);
  }

  function handlechange(e){
    setLogindata({
      ...logindata,
      [e.target.name]: e.target.value,
    });
  }


    return (  


        <div>

                <div>ADMIN LOGIN</div>

            <form onSubmit={handlesubmit}> 
                <input type="email" name="email" placeholder="email" value={logindata.email} onChange={handlechange} />
                <input type="tel" name="phone" placeholder="phone" value={logindata.phone} onChange={handlechange} />
                <input type="password" name="password" placeholder="password" value={logindata.password} onChange={handlechange} />
                <button type="submit">Submit   ...</button>

                
            </form>
        </div>
    );
}

export default Loginadmin;