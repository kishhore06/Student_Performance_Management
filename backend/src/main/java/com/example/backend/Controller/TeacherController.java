package com.example.backend.Controller;

import java.util.Map;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.example.backend.Entity.Teacher;
import com.example.backend.Service.TeacherService;

@RestController
@RequestMapping("/api/teacher")
@CrossOrigin(origins = "http://localhost:3000")
public class TeacherController {
    
    @Autowired
    private TeacherService teacherService;

    @PostMapping("/register")
    public Teacher teacherregister(@RequestBody Teacher teacher){
        return teacherService.teacherregister(teacher);
    }

    @PostMapping("/login")
    public Map<String,Object> teacherlogin(@RequestBody Map<String,String> loginDetails){
        String email = loginDetails.get("email");
        String pass = loginDetails.get("pass");
        return teacherService.teacherlogin(email,pass);
    }
}
