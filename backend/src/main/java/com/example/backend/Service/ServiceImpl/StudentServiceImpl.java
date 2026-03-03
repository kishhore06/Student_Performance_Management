package com.example.backend.Service.ServiceImpl;

import java.util.HashMap;
import java.util.List;
import java.util.Map;
import java.util.Optional;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
import org.springframework.stereotype.Service;

import com.example.backend.Entity.Student;
import com.example.backend.Repository.StudentRepo;
import com.example.backend.Service.StudentService;

@Service
public class StudentServiceImpl implements StudentService{
    @Autowired
    private StudentRepo studentRepo;

    private BCryptPasswordEncoder encoder = new BCryptPasswordEncoder();

    @Override
    public Student studentregister(Student student){
        student.setPass(encoder.encode(student.getPass()));
        return studentRepo.save(student);
    }

    @Override
    public Map<String,Object> studentlogin(String email,String pass){
        Map<String,Object> response = new HashMap<>();
        Optional<Student> optionalStudent = studentRepo.findByEmail(email);

        if(optionalStudent.isEmpty()){
            response.put("success",false);
            response.put("message","Email Not Found");
            return response;
        }

        Student student = optionalStudent.get();
        if(!encoder.matches(pass, student.getPass())){
            response.put("sucess",false);
            response.put("message","Incorrect Password");
            return response;
        }

        response.put("success",true);
        response.put("message","Login SuccessFul");
        return response;
    }

    @Override
    public Student getStudent(long reg){
        Optional<Student> optionalDetail = studentRepo.findByReg(reg);
        Student student = optionalDetail.get();
        return student;
    }

    @Override
    public List<Student> searchstudent(){
        return studentRepo.findAll();
    }

    @Override
    public Student searchStudent(long reg){
        return studentRepo.findByReg(reg).orElse(null);
    }

    @Override
    public void deleteStudent(long reg){
        Optional<Student> student = studentRepo.findByReg(reg);

        if(student.isPresent()){
            studentRepo.delete(student.get());
        }
        else{
            throw new RuntimeException("Student not found");
        }
    }

    @Override
    public void editStudent(long nreg,Student newStudent){

        Optional<Student> optionalEdit = studentRepo.findByReg(nreg);
        if(optionalEdit.isPresent()){
            Student student = optionalEdit.get();

            student.setReg(newStudent.getReg());
            student.setName(newStudent.getName());
            student.setEmail(newStudent.getEmail());
            student.setPass(encoder.encode(newStudent.getPass()));
            student.setTmark(newStudent.getTmark());
            student.setEmark(newStudent.getEmark());
            student.setMmark(newStudent.getMmark());
            student.setSmark(newStudent.getSmark());
            student.setCmark(newStudent.getCmark());
            

            studentRepo.save(student);
        }
    }
}
