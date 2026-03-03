import { useEffect,useState } from "react";
import { useLocation } from "react-router-dom";
import { useNavigate } from "react-router-dom";
import './StudentDashBoard.css';

function StudentDashBoard(){

    const [student,setStudent] = useState(null);
    const [grade,setGrade] = useState("");
    const [comment,setComment] = useState("");

    const location = useLocation();
    const reg = location.state?.reg;
    const navigate = useNavigate();

    useEffect(() => {
        fetch(`http://localhost:8080/api/student/student/${reg}`)
        .then(res => res.json())
        .then(data => {
            setStudent(data);

            const tmark = Number(data.tmark);
            const emark = Number(data.emark);
            const mmark = Number(data.mmark);
            const smark = Number(data.smark);
            const ccmark = Number(data.cmark);

            const avgm = (tmark+emark+mmark+smark+ccmark)/5;
            const avg = Math.trunc(avgm);

            if(avg>=90 && avg<=100){
                setGrade("A+");
                setComment("OutStanding");
            }
            else if(avg>=80 && avg<=89){
                setGrade("A");
                setComment("Excellent");
            }
            else if(avg>=70 && avg<=79){
                setGrade("B+");
                setComment("Very Good");
            }
            else if(avg>=60 && avg<=69){
                setGrade("B");
                setComment("Good");
            }
            else if(avg>=50 && avg<=59){
                setGrade("C");
                setComment("Average");
            }
            else if(avg>=40 && avg<=49){
                setGrade("D");
                setComment("Below Average");
            }
            else{
                setGrade("F");
                setComment("Fail");
            }
        })
        .catch(error => console.log(error));
    },[reg])

    if (!student) {
        return <h2>Loading...</h2>;
    }

    return(
        <div className="sbb">
            <div className="sbbody">
                <h2>Welcome <span>{student.name}</span></h2>
                <div className="sbbcontent">
                    <p>Register Number: <span>{student.reg}</span></p>
                    <p>Email Address: <span>{student.email}</span></p>
                    <p>Tamil Mark: <span>{student.tmark}</span></p>
                    <p>English Mark: <span>{student.emark}</span></p>
                    <p>Math Mark: <span>{student.mmark}</span></p>
                    <p>Science Mark: <span>{student.smark}</span></p>
                    <p>Computer Mark:<span>{student.cmark}</span></p>
                    <p>Grade: <span>{grade}</span></p>
                    <p>Comments: <span>{comment}</span></p>
                </div>
                <div className="sbbottom">
                    <button onClick={()=>{
                        localStorage.removeItem("isStudentLoggedIn");
                        navigate("/")}
                }>Exit</button>
                </div>
            </div>
        </div>
    );
}

export default StudentDashBoard;