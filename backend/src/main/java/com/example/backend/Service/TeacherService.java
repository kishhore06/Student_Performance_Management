package com.example.backend.Service;

import java.util.Map;

import com.example.backend.Entity.Teacher;

public interface TeacherService {
    public Teacher teacherregister(Teacher teacher);

    public Map<String,Object> teacherlogin(String email,String pass);
}
