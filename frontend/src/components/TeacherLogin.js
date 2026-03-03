import { useState } from "react";
import { useNavigate } from "react-router-dom";
import './TeacherLogin.css';


function TeacherLogin(){
    const [email,setemail] = useState("");
    const [pass,setpass] = useState("");
    const navigate = useNavigate();

    const tlHandleLogin = async (e) =>{
        e.preventDefault();

        const teacherlog = {
            email,
            pass
        };

        try{
            const response = await fetch("http://localhost:8080/api/teacher/login",{
                method: "POST",
                headers: {
                    "Content-Type":"application/json"
                },
                body:JSON.stringify(teacherlog)
            });

            const data = await response.json();

            if(data.success){
                alert("Login Successful");
                localStorage.setItem("Teacher-Email",email);
                localStorage.setItem("isTeacherLoggeddIn","true");
                navigate("/home");
            }
            else{
                alert(data.message);
            }
        }
        catch(error){
            console.error(error);
            alert("Login Failed")
        }
    }
    return(
        <div className="lbody">
            <div className="tlbody">
                <h2>Sign In</h2>
                <p>Enter your credentials to continue</p>

                <form className="tlcontent" onSubmit={tlHandleLogin}>
                    <input type="email" placeholder="Email" 
                    value={email} onChange={(e)=>setemail(e.target.value)} required/>
                    <input type="password" placeholder="Password" 
                    value={pass} onChange={(e)=>setpass(e.target.value)} required/>
                    <button type="submit">Sign In</button>
                    <p>Don't have an account?<span onClick={()=>navigate("/teacher-register")}>Create one</span></p>
                </form>
            </div>
        </div>
    );
}
export default TeacherLogin;