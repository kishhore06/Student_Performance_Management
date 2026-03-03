import './StudentDetails.css'
import { useState } from 'react';
import SDStudent from '../assests/sdstudent.png';
import SDAcademic from '../assests/sdacademic.png';

function StudentDetails(){
    const[reg,setReg] = useState("");
    const[name,setName] = useState("");
    const[email,setEmail] = useState("");
    const[pass,setPass] = useState("");
    const[tmark,setTmark] = useState("");
    const[emark,setEmark] = useState("");
    const[mmark,setMmark] = useState("");
    const[smark,setSmark] = useState("");
    const[cmark,setCmark] = useState("");

    const sregister = async (e) =>{
        e.preventDefault();

        const sdetails = {
            reg,
            name,
            email,
            pass,
            tmark,
            emark,
            mmark,
            smark,
            cmark
        };

        try{
            const response = await fetch("http://localhost:8080/api/student/student-details",{
                method:"POST",
                headers:{
                    "Content-Type":"application/json"
                },
                body: JSON.stringify(sdetails)
            });

            if(response.ok){
                alert("Student Details Added");
            }
            else{
                alert("Details Not Added");
            }
        }
        catch(error){
            console.log(error);
            alert("Server Error");
        }
    };

    const sdclear = () => {
        setReg("");
        setName("");
        setEmail("");
        setPass("");
        setTmark("");
        setEmark("");
        setMmark("");
        setSmark("");
        setCmark("");
    }
    return(
        <div className='sdb'>
            <div className='sdbody'>
                <div className='sdtop'>
                    <h2>Add Student Marks</h2>
                    <div className='sdimage'>
                        <img src={SDStudent} alt=''/>
                        <p>Personal information</p>
                    </div>
                    <form className='sdinput'>
                        <p>Student ID Number:</p>
                        <input type='number' placeholder='Enter Student Register Number' 
                        value={reg} onChange={(e)=>setReg(e.target.value)} required/>
                        <p>Student Name:</p>
                        <input type='text' placeholder='Enter Student name' 
                        value={name} onChange={(e)=>setName(e.target.value)} required/>
                        <p>Email Address:</p>
                        <input type='email' placeholder='Enter Student Email Address' 
                        value={email} onChange={(e)=>setEmail(e.target.value)} required/>
                        <p>Student Password:</p>
                        <input type='password' placeholder='Enter Student Password' 
                        value={pass} onChange={(e)=>setPass(e.target.value)} required/>
                    </form>
                </div>
                <div className='sdcontent'>
                    <div className='sdcimage'>
                        <img src={SDAcademic} alt=''/>
                        <h2>Academic Marks</h2>
                    </div>
                    <div className='sdmark'>
                        <div className='tmark'>
                            <h4>Tamil Marks *</h4>
                            <input type='number' placeholder='Enter marks (0-100)' min={0} max={100}
                            value={tmark} onChange={(e)=>setTmark(e.target.value)}/>
                        </div>
                        <div className='emark'>
                            <h4>English Marks *</h4>
                            <input type='number' placeholder='Enter marks (0-100)' min={0} max={100}
                            value={emark} onChange={(e)=>setEmark(e.target.value)}/>
                        </div>
                        <div className='mmark'>
                            <h4>Maths Marks *</h4>
                            <input type='number' placeholder='Enter marks (0-100)' min={0} max={100}
                            value={mmark} onChange={(e)=>setMmark(e.target.value)}/>
                        </div>
                        <div className='smark'>
                            <h4>Science Marks *</h4>
                            <input type='number' placeholder='Enter marks (0-100)' min={0} max={100}
                            value={smark} onChange={(e)=>setSmark(e.target.value)}/>
                        </div>
                        <div className='cmark'>
                            <h4>Computer Marks *</h4>
                            <input type='number' placeholder='Enter marks (0-100)' min={0} max={100}
                            value={cmark} onChange={(e)=>setCmark(e.target.value)}/>
                        </div>
                    </div>
                </div>
                <div className='sdbottom'>
                    <button onClick={sregister}>Save Student Details</button>
                    <button onClick={sdclear}>Clear Form</button>
                </div> 
            </div>
        </div>
    );
}

export default StudentDetails;