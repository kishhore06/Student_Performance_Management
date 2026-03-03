import { useState,useEffect } from "react";
import { useNavigate } from "react-router-dom";
import './StudentRecords.css';

function StudentRecords(){

    const [student,setStudent] = useState([]);
    const [searchReg,setSearchReg] = useState("");


    const fetchStudent = (reg = "") =>{
        let url = "http://localhost:8080/api/student/search";

    if (reg !== "") {
        url += `?reg=${reg}`;
    }

        fetch(url).then(res => res.json()).then(data => {
            if (Array.isArray(data)) {
                setStudent(data);
            } else {
                setStudent([data]);
            }
        })
        .catch(error => console.log(error));
    };

    useEffect(()=>{
        fetchStudent();
    },[])

    useEffect(()=>{ 
        fetchStudent(searchReg);
    },[searchReg])

    const deleteStudent = async (reg) =>{
        try{
            const response = await fetch(`http://localhost:8080/api/student/${reg}`,{
                method:"DELETE"
            });

        if(response.ok){
            alert("Student Data Deleted");
            fetchStudent(searchReg);
        }
        else{
            alert("Error in deletion");
        }
        }
        catch(error){
            console.log(error);
            alert("Server Error");
        }
    }

    const navigate = useNavigate();
    const editStudent = (reg,name,email,tmark,emark,mmark,smark,cmark) =>{
        navigate("/editStudent", {state:{reg,name,email,tmark,emark,mmark,smark,cmark}});
    }

    return(
        <div className="srbody">
            <h2>View Student Records</h2>
            <div className="search">
                <input type="number" placeholder="Enter Student Register Number"
                value={searchReg} onChange={(e)=>setSearchReg(e.target.value)}/>
                <button>Search</button>
            </div>
            <div className="t">
                <table border="1"> 
                    <thead>
                        <tr>
                            <th>Register Number</th>
                            <th>Name</th>
                            <th>Email</th>
                            <th>Tamil</th>
                            <th>English</th>
                            <th>Maths</th>
                            <th>Science</th>
                            <th>Computer</th>
                            <th>Action</th>
                        </tr>
                    </thead>
                    <tbody>
                        {student.map((s) => (
                            <tr key={s.reg}>
                                <td>{s.reg}</td>
                                <td>{s.name}</td>
                                <td className="sre">{s.email}</td>
                                <td>{s.tmark}</td>
                                <td>{s.emark}</td>
                                <td>{s.mmark}</td>
                                <td>{s.smark}</td>
                                <td>{s.cmark}</td>
                                <td className="action">
                                    <button onClick={()=>editStudent(s.reg,s.name,s.email,s.tmark,
                                        s.emark,s.mmark,s.smark,s.cmark
                                    )}>Edit</button>
                                    <button onClick={()=>deleteStudent(s.reg)}>Delete</button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
}

export default StudentRecords;