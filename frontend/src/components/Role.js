import { useNavigate } from "react-router-dom";
import book from '../assests/book.png';
import teacher from '../assests/teacher.png';
import student from '../assests/student.png';
import './Role.css';

function Role(){
    const navigate = useNavigate();
    return(
        <div className="body">
            <div className="top">
                <div className="image">
                    <img src={book} alt="Book"/>
                </div>
                <div className="topcontent">
                    <h2 className="topheading">Education Portal</h2>
                    <p className="toppara">Welcome to our modern learning platform. Choose your role to 
                    get started with personalized dashboard and tools.
                    </p>
                </div>
            </div>
            <div className="bottom">
                <div className="teacher" onClick={() => navigate("/teacher-portal")}>
                    <img src={teacher} alt="teacher"/>
                    <h3>Teacher Portal</h3>
                    <p>Manage your students, track their progress, assign grades, and provide 
                        comprehensive feedback.
                    </p>
                    </div>
                <div className="student" onClick={()=> navigate("/student-login")}>
                    <img src={student} alt="teacher"/>
                    <h3>Student Portal</h3>
                    <p>Access your performance metrics, grades, assignments, and receive
                         personalized feedback from teachers.
                    </p>
                </div>
            </div>
        </div>
    );
}

export default Role;