package com.example.backend.Repository;

import java.util.Optional;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;
import com.example.backend.Entity.Student;

@Repository
public interface StudentRepo extends JpaRepository<Student,Long>{
    Optional<Student> findByEmail(String email);
    Optional<Student> findByReg(long reg);
}
