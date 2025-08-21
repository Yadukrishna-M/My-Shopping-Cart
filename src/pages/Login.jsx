import { useContext, useState } from "react";
import { myContext } from "./context";
import { useNavigate } from "react-router-dom";
import './login.css';
export default function Login(){


    const{login } =useContext(myContext);
    const[email,setEmail] = useState("")
    const[password,setPassword] = useState("")
    const[error, setError] = useState('')
    const nav=useNavigate()
    console.log(login);

    function loginBtn(){
        const loggedUser = login.find((RegUser) => RegUser.emailData === email && RegUser.passwordData === password);

        if (loggedUser) {
            alert("login succcess")
            
            nav('/')
        }
        else{
            setError("Invalid input");
        }
       

    }

return(
    <div className="login">
        <h1 className="text-blue-800 font-bold text-xl sm:text-3xl sm:text-3xl cursor-pointer tracking-wide">Login Page</h1>
      
    Email:
        <input type="email" value={email} onChange={((e) => setEmail(e.target.value))}/>
    
        <br/>
    Password:
        <input type="password" value={password} onChange={((e) => setPassword(e.target.value))}/>
    
        
        <br/>
        <button onClick={loginBtn}>Login</button>
       
    </div>
)

}