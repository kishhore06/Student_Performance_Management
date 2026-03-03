import StudentHub from '../assests/studenthub.png';
import { useNavigate } from 'react-router-dom';
import './Home.css';

function Home(){
    const navigate = useNavigate();
    return(
        <div className='hb'>
            <div className="hbody">
                <div className="htop">
                    <img src={StudentHub} alt="Student"/>
                    <h3>Student Management System</h3>
                </div>
                <div className='hcontent'>
                    <h1>Manage Student Performance</h1>
                    <h2>Made Simple</h2>
                    <p>Streamline your students data management with our intuitive platform.Add new
                        students, view all records, and  keep everything organized in one place.
                    </p>
                </div>
                <div className='hbottom'>
                    <button onClick={()=>navigate("/student-details")}>Add New Student</button>
                    <button onClick={()=>navigate("/all-records")}>View All Records</button>
                </div>
            </div>
        </div>
    );
}
export default Home;