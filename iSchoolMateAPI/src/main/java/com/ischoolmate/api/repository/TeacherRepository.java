package com.ischoolmate.api.repository;

import org.springframework.data.jpa.repository.JpaRepository;

import com.ischoolmate.api.entity.Teacher;

public interface TeacherRepository extends JpaRepository<Teacher, Long> {
    boolean existsByEmailIgnoreCase(String email);
}
