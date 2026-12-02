import { useNavigate } from "react-router-dom";
import {registerschema} from "../../component/registerschema/registerschema";
import {zodResolver } from "@hookform/resolvers/zod"
import { useForm } from "react-hook-form";
function Adminregister() {
   const navigate = useNavigate();
  const { register, handleSubmit, formState: { errors } } = useForm({
    resolver: zodResolver(registerschema)
  });

  function onsubmit(data) {
    console.log(data);
    navigate("/admin/loginadmin", { state: data });
  }

  return (
  <div  className="min-h-screen flex items-center justify-center bg-slate-100 px-4 py-8" >
     <div>
         <div className="w-full max-w-md bg-white rounded-xl shadow-md border border-slate-200 p-6 sm:p-8" >
      <form onSubmit={handleSubmit(onsubmit)}>
      {/*//! email :*/}
        <input type="email" placeholder="enter email" 
        className="w-full rounded-lg border border-slate-300 px-3.5 py-2 text-sm text-slate-900 "
        {...register("email")} />
        {errors.email && <p className="mt-1 text-xs text-red-600" >{errors.email.message}</p>}
        
       {/*//! phone :*/}
        <input type="tel" placeholder="enter phone" 
        className="w-full rounded-lg border border-slate-300 px-3.5 py-2 text-sm text-slate-900 "
        {...register("phone")} />
        {errors.phone && <p className="mt-1 text-xs text-red-600" >{errors.phone.message}</p>}
        
        
        {/*//! password :*/} 
        <input type="password" placeholder="enter password" 
        className="w-full rounded-lg border border-slate-300 px-3.5 py-2 text-sm text-slate-900 "
        {...register("password")} />
        {errors.password && <p className="mt-1 text-xs text-red-600">{errors.password.message}</p>}
        
        <button type="submit" className="w-full rounded-lg bg-slate-900 px-4 py-2.5 text-sm font-medium text-white hover:bg-slate-80" >submit button</button>
      </form>
    </div>
        




     </div>



  </div>
  );
}

export default Adminregister;