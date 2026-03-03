package com.example.backend.Service.ServiceImpl;

import java.util.HashMap;
import java.util.Map;
import java.util.Optional;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
import org.springframework.stereotype.Service;

import com.example.backend.Entity.Teacher;
import com.example.backend.Repository.TeacherRepo;
import com.example.backend.Service.TeacherService;

@Service
public class TeacherServiceImpl implements TeacherService{
    @Autowired
    private TeacherRepo teacherRepo;

    private BCryptPasswordEncoder encoder = new BCryptPasswordEncoder();

    @Override
    public Teacher teacherregister(Teacher teacher){
        teacher.setPass(encoder.encode(teacher.getPass()));
        return teacherRepo.save(teacher);
    }
    
    @Override
    public Map<String,Object> teacherlogin(String email,String pass){
        Map<String,Object> response = new HashMap<>();
        Optional<Teacher> teacherOptional = teacherRepo.findByEmail(email);

        if(teacherOptional.isEmpty()){
            response.put("success", false);
            response.put("message","Email not Present");
            return response;
        }
        
        Teacher teacher = teacherOptional.get();
        if(!encoder.matches(pass,teacher.getPass())){
            response.put("success", false);
            response.put("message","Password not Matched");
            return response;
        }

        response.put("success",true);
        response.put("message","Login Successfull");
        return response;
    }
}
