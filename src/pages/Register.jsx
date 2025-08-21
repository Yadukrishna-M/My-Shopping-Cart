import { useContext, useState } from "react";
import { myContext } from "./context";
import { useNavigate } from "react-router-dom";
export default function Register(){


    const {login,setLogin}=useContext(myContext)
    const[inputData,setInputData]=useState([])
    const[passwordData, setPasswordData]=useState([])
    const[emailData,setEmailData] = useState([])
    const nav=useNavigate()
    console.log(inputData)
    console.log(passwordData)
    console.log(emailData)
    console.log("login",login)


    function LoginBtn() {
        nav('/Login')
     }

function AddinputData(inputData){
    const regUser={inputData,passwordData,emailData}

    console.log("RegUser",regUser);

    setLogin([...login,regUser])
    nav('/Login');

}
return(
    <div>
        <h1 className="text-blue-800 font-bold text-xl sm:text-3xl sm:text-3xl cursor-pointer tracking-wide">Register Page</h1>


        <button onClick={LoginBtn}>Login Page</button>
        <br/>
        Name:
        <input type="text" value={inputData} onChange={((e) => setInputData(e.target.value))}/>
    
        <br/>
    Email:
        <input type="email" value={emailData} onChange={((e) => setEmailData(e.target.value))}/>
    
        <br/>
    Password:
        <input type="password" value={passwordData} onChange={((e) => setPasswordData(e.target.value))}/>
    
        
        <br/>
        <button onClick={()=>AddinputData(inputData)}>Register</button>
        <>
        {/* <ul>
           {Login.map((data) => (
            <li>
                {data}
        
           ))}
        </ul> */}
        </>
    </div>
)

}