import { useState } from "react";
import { useLocation } from "react-router-dom";

function Admindashboard() {
    const location = useLocation();
    const [userdata,setUserdata] = useState("");
    function display(){
        setUserdata(location.state);
        console.log(userdata);

    }
    
    
    
    return ( 

        <div>
            <button onClick={display}> click mee</button>
            
        </div>

     );
}

export default Admindashboard;