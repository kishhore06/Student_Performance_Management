package com.example.backend.Service;

import java.util.List;
import java.util.Map;
import com.example.backend.Entity.Student;

public interface StudentService{
    public Student studentregister(Student student);
    public Map<String,Object> studentlogin(String email,String pass);

    public Student getStudent(long reg);

    public List<Student> searchstudent();
    public Student searchStudent(long reg);

    public void deleteStudent(long reg);

    public void editStudent(long nreg,Student newStudent);
}
