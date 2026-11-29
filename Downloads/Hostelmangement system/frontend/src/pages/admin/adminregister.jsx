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
    <div>
      <form onSubmit={handleSubmit(onsubmit)}>
        <input type="email" placeholder="enter email" {...register("email")} />
        {errors.email && <p>{errors.email.message}</p>}
        <input type="tel" placeholder="enter phone" {...register("phone")} />
        {errors.phone && <p>{errors.phone.message}</p>}
        <input type="password" placeholder="enter password" {...register("password")} />
        {errors.password && <p>{errors.password.message}</p>}
        <button type="submit">submit button</button>
      </form>
    </div>
  );
}

export default Adminregister;