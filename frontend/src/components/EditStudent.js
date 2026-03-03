import { useState} from "react";
import { useLocation } from "react-router-dom";
import { useNavigate } from "react-router-dom";
import './EditStudent.css';

function EditStudent(){

    const navigate = useNavigate();
    const location = useLocation();
    const nreg = location.state?.reg;
    const nname = location.state?.name;
    const nemail = location.state?.email;
    const ntmark = location.state?.tmark;
    const nemark = location.state?.emark;
    const nmmark = location.state?.mmark;
    const nsmark = location.state?.smark;
    const ncmark = location.state?.cmark;
    
    const [reg,setreg] = useState(nreg);
    const [name,setname] = useState(nname);
    const [email,setemail] = useState(nemail);
    const [tmark,settmark] = useState(ntmark);
    const [emark,setemark] = useState(nemark);
    const [mmark,setmmark] = useState(nmmark);
    const [smark,setsmark] = useState(nsmark);
    const [cmark,setcmark] = useState(ncmark);
    const [pass,setpass] = useState(nreg);

    const save = async (e) => {
        e.preventDefault();

        const saveddata = {
            reg: Number(reg),
            name,
            email,
            pass: String(pass),
            tmark: Number(tmark),
            emark: Number(emark),
            mmark: Number(mmark),
            smark: Number(smark),
            cmark: Number(cmark)
        };

        try{
            const response = await fetch(`http://localhost:8080/api/student/${nreg}`,{
                method:"PUT",
                headers:{
                    "Content-Type" : "application/json"
                },
                body : JSON.stringify(saveddata)
            });

            if(response.ok){
                alert("Student Data Edited Succesfully");
                navigate("/all-records");
            }
            else{
                alert("Error in Editing Student Data");
            }
        }
        catch(error){
            alert("Server Error");
            console.log(error);
        }
    }

    return(
        <div className="esb">
            <div className="esbody">
                <div className="estop">
                    <h2>Edit Student Details</h2>
                </div>
                <div className="escontent">
                    <div className="nreg">
                        <p>Enter new Register Number</p>
                        <input type="number" value={reg} 
                        onChange={(e)=>setreg(e.target.value)}/>
                    </div>
                    <div className="nname">
                        <p>Enter new Name</p>
                        <input type="text" value={name} 
                        onChange={(e)=>setname(e.target.value)}/>
                    </div>
                    <div className="nemail">
                        <p>Enter new Email</p>
                        <input type="text" value={email} 
                        onChange={(e)=>setemail(e.target.value)}/>
                    </div>
                    <div className="npass">
                        <p>Enter new Student Password</p>
                        <input type="text" value={pass} 
                        onChange={(e)=>setpass(e.target.value)}/>
                    </div>
                    <div className="ntmark">
                        <p>Enter new Tamil Mark</p>
                        <input type="number" value={tmark} 
                        onChange={(e)=>settmark(e.target.value)}/>
                    </div>
                    <div className="nemark">
                        <p>Enter new English Mark</p>
                        <input type="number" value={emark} 
                        onChange={(e)=>setemark(e.target.value)}/>
                    </div>
                    <div className="nmmark">
                        <p>Enter new Maths Mark</p>
                        <input type="number" value={mmark} 
                        onChange={(e)=>setmmark(e.target.value)}/>
                    </div>
                    <div className="nsmark">
                        <p>Enter new Science Mark</p>
                        <input type="number" value={smark} 
                        onChange={(e)=>setsmark(e.target.value)}/>
                    </div>
                    <div className="ncmark">
                        <p>Enter new Computer Mark</p>
                        <input type="number" value={cmark} 
                        onChange={(e)=>setcmark(e.target.value)}/>
                    </div>
                </div>
                <div className="sebottom">
                    <button onClick={save}>Save</button>
                </div>
            </div>
        </div>
    );
}

export default EditStudent;