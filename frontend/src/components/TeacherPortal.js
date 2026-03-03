import tpteacher from '../assests/tpteacher.png';
import tpregister from '../assests/tpregister.png';
import tplogin from '../assests/tplogin.png';
import tpstudent from '../assests/tpstudent.png';
import tpgrade from '../assests/tpgrade.png';
import { useNavigate } from 'react-router-dom';
import './TeacherPortal.css';

function TeacherPortal(){
    const navigate =  useNavigate();
    return(
        <div className="tpbody">
            <div className="tptop">
                <img src={tpteacher} alt="Teacher"/>
                <h2>Teacher Portal</h2>
                <p>Manage your classroom effectively. Register for a new account or login to continue.</p>
            </div>
            <div className="tpcenter">
                <div className='register' onClick={()=>navigate("/teacher-register")}>
                    <img src={tpregister} alt='Register'/>
                    <div className='reg'>
                        <h2>Register</h2>
                        <p>Create a new teacher account</p>
                    </div>
                </div>
                <div className='tplogin' onClick={()=>navigate("/teacher-login")}>
                    <img src={tplogin} alt='login'/>
                    <div className='log'>
                        <h2>Login</h2>
                        <p>Access your existing account</p>
                    </div>
                </div>
            </div>
            <h1 className='tph1'>Teaching Tools & Features</h1>
            <div className="tpbottom">
                <div className='stuman'>
                    <img src={tpstudent} alt='manage'/>
                    <h2>Student Management</h2>
                    <p>Organize and track all your students in one comprehensive dashboard.</p>
                </div>
                <div className='grade'>
                    <img src={tpgrade} alt='grade'/>
                    <h2>Grade Management</h2>
                    <p>Effeciently assign grades and provide detailed feedback to students.</p>
                </div>
            </div>
        </div>
    );
}

export default TeacherPortal;