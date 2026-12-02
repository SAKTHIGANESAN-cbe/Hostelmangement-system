import { useNavigate } from "react-router-dom";
import { registerschema } from "../../component/registerschema/registerschema";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";

function Register() {
     const navigate = useNavigate();
     const {register,handleSubmit,formState:{errors}} = useForm({
     resolver :zodResolver(registerschema)

     });
    
    function OnSubmit(data){
        console.log(data);
        alert("register successs  .....");
        navigate("/student/login",{           // ! if succes move to login
            state:data,
        })
}


    return ( 
     <div>
       <div className="min-h-screen flex items-center justify-center bg-slate-100 px-4 py-8">  
        <div className="w-full max-w-md bg-white rounded-xl shadow-md border border-slate-200 p-6 sm:p-8">
        <h1 className="text-2xl font-bold text-center text-slate-800 mb-6 tracking-tight">OkOK REGISTRATION  PAGE</h1>
     
      <form onSubmit={handleSubmit(OnSubmit)} >
     {/*//! name  : */}
      <input type="text" placeholder="enter you name " 
      required  className="w-full px-3.5 py-2.5 text-sm text-slate-900 bg-slate-50 border border-slate-300 rounded-lg transition"  
      {...register("name")}/>
     <p className="text-xs text-red-600 mt-1 min-h-[1rem]">{errors.name?.message}</p>


    
     {/*//! email : */}
     <input type="email" placeholder="enter you email" 
     required className="w-full px-3.5 py-2.5 text-sm text-slate-900 bg-slate-50 border border-slate-300 rounded-lg transition" 
     {...register("email")}/>
     <p className="text-xs text-red-600 mt-1 min-h-[1rem]">{errors.email?.message}</p>


      {/*//! password : */}
     <input type="password" placeholder="enter you password" 
     required className="w-full px-3.5 py-2.5 text-sm text-slate-900 bg-slate-50 border border-slate-300 rounded-lg transition" 
      {...register("password")} />
     <p className="text-xs text-red-600 mt-1 min-h-[1rem]">{errors.password?.message}</p>

      {/*//! number  : */}
     <input type="number" 
     placeholder="enter you age " required
     className="w-full px-3.5 py-2.5 text-sm text-slate-900 bg-slate-50 border border-slate-300 rounded-lg transition" 
     {...register("age")}/>
     <p className="text-xs text-red-600 mt-1 min-h-[1rem]" >{errors.age?.message}</p>
     <button type="submit" className="w-full py-2.5 px-4 bg-indigo-600 hover:bg-indigo-700 active:bg-indigo-800 text-white font-semibold text-sm rounded-lg shadow-sm transition cursor-pointer mt-2" >submit</button>

     
     </form>
     </div> 

     </div>
  </div>
     );
}

export default Register;

