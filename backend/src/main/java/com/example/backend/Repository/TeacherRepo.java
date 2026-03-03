package com.example.backend.Repository;

import java.util.Optional;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;
import com.example.backend.Entity.Teacher;

@Repository
public interface TeacherRepo extends JpaRepository<Teacher,Long>{
    Optional<Teacher> findByEmail(String email);
}
