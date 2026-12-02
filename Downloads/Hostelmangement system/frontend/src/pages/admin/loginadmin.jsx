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
    const checkdata = location.state;  // ! check data from regitser 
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

    <div className="min-h-screen flex items-center justify-center bg-slate-100 px-4 py-8" >

      <div className="w-full max-w-md bg-white rounded-xl shadow-md border border-slate-200 p-6 sm:p-8" >

          <div>

                <div className="text-2xl font-bold text-center text-slate-800 mb-6 tracking-tight">ADMIN LOGIN</div>

            <form onSubmit={handlesubmit}> 
             {/*//! email :*/}
                <input type="email" name="email" placeholder="email" value={logindata.email} className="w-full px-3.5 py-2.5 text-sm text-slate-900 bg-slate-50 border border-slate-300 rounded-lg" onChange={handlechange} />
             {/*//! phone :*/}
                <input type="tel" name="phone" placeholder="phone" value={logindata.phone} className="w-full px-3.5 py-2.5 text-sm text-slate-900 bg-slate-50 border border-slate-300 rounded-lg"  onChange={handlechange} />
            {/*//! password  :*/}
                <input type="password" name="password" placeholder="password" value={logindata.password}  className="w-full px-3.5 py-2.5 text-sm text-slate-900 bg-slate-50 border border-slate-300 rounded-lg" onChange={handlechange} />
                <button type="submit" className="w-full py-2.5 px-4 bg-indigo-600 hover:bg-indigo-700 active:bg-indigo-800 text-white font-semibold text-sm rounded-lg shadow-sm transition cursor-pointer mt-2" >Submit   ...</button>

                
            </form>
        </div>





      </div>





    </div>
   
    );
}

export default Loginadmin;