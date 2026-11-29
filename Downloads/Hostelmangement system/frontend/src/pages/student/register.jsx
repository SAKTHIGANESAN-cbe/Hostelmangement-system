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
        navigate("/student/login",{
            state:data,
        })
}


    return ( 
     <div>
      
        <h1>OkOK REGISTRATION  PAGE</h1>
     <form onSubmit={handleSubmit(OnSubmit)} >
     <input type="text" placeholder="enter you name " required  {...register("name")}/>
     <p>{errors.name?.message}</p>
     <input type="email" placeholder="enter you email" required {...register("email")}/>
     <p>{errors.email?.message}</p>
     <input type="password" placeholder="enter you password" required  {...register("password")} />
     <p>{errors.password?.message}</p>
     <input type="number" placeholder="enter you age " required {...register("age")}/>
     <p>{errors.age?.message}</p>
     <button type="submit" >submit</button>

     <div>  end </div>
     </form>
     
  </div>
     );
}

export default Register;

