import { Navigate } from "react-router-dom";

const SProtectedRoute = ({children}) => {
    const sloggedIn = localStorage.getItem("isStudentLoggedIn");

    if(sloggedIn !== "true"){
        return <Navigate to={"/student-login"} replace/>
    }
    return children;
}
export default SProtectedRoute;