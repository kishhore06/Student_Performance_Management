import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Role from './components/Role';
import StudentLogin from "./components/StudentLogin";
import TeacherPortal from './components/TeacherPortal';
import TeacherRegister from './components/TeacherRegister';
import TeacherLogin from './components/TeacherLogin';
import Home from './components/Home';
import NavBar from "./components/NavBar";
import StudentDetails from "./components/StudentDetails";
import StudentDashBoard from "./components/StudentDashBoard";
import StudentRecords from "./components/StudentRecords";
import EditStudent from "./components/EditStudent";
import ChartComponent from "./components/ChartComponent";
import ProtectedRoute from "./components/ProtectedRoute";
import SProtectedRoute from "./components/SProtectedRoute";

function App() {
  return (
    <Router>
      <Routes>
          <Route path="/" element={<Role />} />
          <Route path="/teacher-portal" element={<TeacherPortal />}/>
          <Route path="/student-login" element={<StudentLogin />} />
          <Route path="/teacher-register" element={<TeacherRegister />}/>
          <Route path="/teacher-login" element={<TeacherLogin />}/>
          <Route path="/student-dashboard" element={
            <SProtectedRoute>
              <StudentDashBoard/>
            </SProtectedRoute>
            }/>
          <Route path="/editStudent" element={
            <ProtectedRoute>
              <EditStudent/>
            </ProtectedRoute>}/>
          <Route path="/home" element={
              <ProtectedRoute>
              <NavBar />
              <Home />
            </ProtectedRoute>
            }/>
          <Route path="student-details" element={
            <ProtectedRoute>
              <NavBar />
              <StudentDetails />
            </ProtectedRoute>
          }/>

          <Route path="all-records" element={
            <ProtectedRoute>
            <NavBar/>
            <StudentRecords/>
            </ProtectedRoute>
          }/>

          <Route path="/charts" element={
            <ProtectedRoute>
            <NavBar/>
            <ChartComponent/>
            </ProtectedRoute>
          }/>
      </Routes>
    </Router>
  );
}

export default App;