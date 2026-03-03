import { useState } from "react";
import { useNavigate } from "react-router-dom";
import trteacher from "../assests/trteacher.png";
import './TeacherRegister.css';


function TeacherRegister(){
    const [fname,setfname] = useState("");
    const [lname,setlname] = useState("");
    const [email,setemail] = useState("");
    const [cname,setcname] = useState("");
    const [uname,setuname] = useState("");
    const [pass,setpass] = useState("");
    const [cpass,setcpass] = useState("");
    const navigate = useNavigate();

    const tHandleRegister = async (e) =>{
        e.preventDefault();

        if(pass !== cpass){
            alert("Password Not Matched");
            return;
        }

        const teacherreg = {
            fname,
            lname,
            email,
            cname,
            uname,
            pass
        };

        try{
            const response = await fetch("http://localhost:8080/api/teacher/register",{
                method: "POST",
                headers: {
                    "Content-Type":"application/json"
                },
                body: JSON.stringify(teacherreg)
            });

            if(response.ok){
                alert("Registration Successful");
                navigate("/teacher-login");
            }
            else{
                alert("Registration Failed");
            }
        }
        catch(error){
            console.error(error);
            alert("Server error");
        }
    };

    return(
        <div className="tbody">
            <div className="trbody">
                <div className="trtop">
                    <img src={trteacher} alt=""/>
                    <h2> Teacher Registration</h2>
                    <p>Join our community of educators</p>
                </div>
                <form className="trcontent" onSubmit={tHandleRegister}>
                    <input type="text" placeholder="First name" 
                    value={fname} onChange={(e)=>setfname(e.target.value)} required/>
                    <input type="text" placeholder="Last name" 
                    value={lname} onChange={(e)=>setlname(e.target.value)} required/>
                    <input type="email" placeholder="Email Address" 
                    value={email} onChange={(e)=>setemail(e.target.value)} required/>
                    <input type="text" placeholder="University/School Name" 
                    value={cname} onChange={(e)=>setcname(e.target.value)} required/>
                    <input type="text" placeholder="Username" 
                    value={uname} onChange={(e)=>setuname(e.target.value)} required/>
                    <input type="password" placeholder="Password" 
                    value={pass} onChange={(e)=>setpass(e.target.value)} required/>
                    <input type="password" placeholder="Confirm password" 
                    value={cpass} onChange={(e)=>setcpass(e.target.value)} required/>
                    <button type="submit">Create Teacher Account</button>
                    <p>Already have an account? <span onClick={()=>navigate("/teacher-login")}>Sign in here</span></p>
                </form>
            </div>
        </div>
    );
}

export default TeacherRegister;