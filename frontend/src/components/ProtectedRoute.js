import { Navigate } from "react-router-dom";

const ProtectedRoute = ({children}) => {
    const loggedIn = localStorage.getItem("isTeacherLoggeddIn");
    if(loggedIn !== "true"){
        return <Navigate to={"/teacher-login"} replace/>
    }
    return children;
}

export default ProtectedRoute;