import {useState} from "react";
import { useNavigate } from "react-router-dom";
import './StudentLogin.css';

function StudentLogin(){
    const [reg,setReg] = useState("");
    const [email,setEmail] = useState("");
    const [password,setPassword] = useState("");
    const navigate = useNavigate();

    const sHandleLogin = async (e) =>{
        e.preventDefault();

        const slogin = {
            email,
            password
        };

        try{
            const response = await fetch("http://localhost:8080/api/student/student-login",{
                method: "POST",
                headers:{
                    "Content-Type":"application/json"
                },
                body: JSON.stringify(slogin)
            });

            const data = await response.json();

            if(data.success){
                alert("Login Successful");
                localStorage.setItem("isStudentLoggedIn","true");
                navigate("/student-dashboard",{state:{reg}});
            }
            else{
                alert(data.message);
            }
        }
        catch(error){
            console.log(error);
            alert("Server error");
        }
    };

    return(
        <div className="slb">
            <div className="slbody">
                <h2>Student Login</h2>
                <form className="slcontent" onSubmit={sHandleLogin}>
                    <input type="text" placeholder="Student Reg"
                        value={reg} onChange={(e)=>setReg(e.target.value)} required/>
                    <input type="email" placeholder="Email"
                    value={email} onChange={(e)=>setEmail(e.target.value)} required/>
                    <input type="password" placeholder="Password"
                    value={password} onChange={(e)=>setPassword(e.target.value)} required/>
                    <button type="submit">Login</button>
                </form>
            </div>
        </div>
    );
}
export default StudentLogin;