package com.example.backend.Controller;

import java.util.List;
import java.util.Map;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

import com.example.backend.Entity.Student;
import com.example.backend.Service.StudentService;

@RestController
@RequestMapping("/api/student")
@CrossOrigin(origins = "http://localhost:3000")
public class StudentController {
    @Autowired
    private StudentService studentService;

    @PostMapping("/student-details")
    public Student studentregister(@RequestBody Student student){
        return studentService.studentregister(student);
    }

    @PostMapping("/student-login")
    public Map<String,Object> studentlogin(@RequestBody Map<String,String> loginDetails){
        String email = loginDetails.get("email");
        String pass = loginDetails.get("password");
        return studentService.studentlogin(email,pass);
    }

    @GetMapping("/student/{reg}")
    public Student getStudent(@PathVariable long reg){
        return studentService.getStudent(reg);
    }

    @GetMapping("/search")
    public List<Student> searchStudent(@RequestParam(required = false) Long reg){
        if(reg == null){
            return studentService.searchstudent();
        }
        Student student = studentService.searchStudent(reg);
        return List.of(student);
    }

    @DeleteMapping("/{reg}")
    public void deleteStudent(@PathVariable long reg){
        studentService.deleteStudent(reg);
    }

    @PutMapping("/{nreg}")
    public void editStudent(@PathVariable long nreg, @RequestBody Student newStudent){
        studentService.editStudent(nreg,newStudent);
    }
}
