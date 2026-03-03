import {Link,useNavigate} from "react-router-dom";
import './NavBar.css'
import StudentHub from "../assests/studenthub.png";

function NavBar(){
    const navigate = useNavigate();
    return(
            <div className="ntop">
                <div className="nimage">
                    <img src={StudentHub} alt="images"/>
                    <h2>StudentHub</h2>
                </div>
                <div className="ncontent">
                    <Link to={"/home"} className="nhome">Home</Link>
                    <Link to={"/student-details"} className="ndet">Add Student Details</Link>
                    <Link to={"/all-records"} className="nrec">All Records</Link>
                    <Link to={"/charts"} className="chart">Chart</Link>
                </div>
                <div className="nbottom">
                    <button onClick={()=>navigate("/student-login")}>Student</button>
                    <button onClick={()=>{
                        localStorage.removeItem("isTeacherLoggeddIn");
                        localStorage.removeItem("Teacher-Email");
                        navigate("/")}}>Logout</button>
                </div>
            </div>
    );
}

export default NavBar;