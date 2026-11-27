import { useForm, useNavigate } from "react-router-dom";
import {registerschema} from "../../component/registerschema/registerschema";
import {zodResolver } from "@hookform/resolvers";
function Adminregister() {


   const navigate = useNavigate();
  const {register,handleSubmit,formState : {errors}}=useForm({
    resolver : zodResolver(registerschema)

  });
function onsubmit(data ){
    console.log(data);
    navigate("/loginadmin",{state: data});



}


    return ( 
        <div>
<form onsubmit={handleSubmit(onsubmit)} >
<input  type="email" placeholder="enter email" name="emai" value={email} {...register(email)}  /> 
<input  type="tel" placeholder="enter phone" name="phone" value={phone} {...register(phone)}  /> 
<input  type="password" placeholder="enter password" name="password" value={password} {...register(password)}  />
<button type="submit" >subit button </button> 
  




</form>
        </div>
     );
}

export default Adminregister;