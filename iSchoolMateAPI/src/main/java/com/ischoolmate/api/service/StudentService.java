package com.ischoolmate.api.service;

import java.util.List;

import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.web.server.ResponseStatusException;

import com.ischoolmate.api.dto.StudentResponse;
import com.ischoolmate.api.mapper.StudentMapper;
import com.ischoolmate.api.repository.StudentRepository;

@Service
public class StudentService {

    private final StudentRepository studentRepository;
    private final StudentMapper studentMapper = new StudentMapper();

    public StudentService(StudentRepository studentRepository) {
        this.studentRepository = studentRepository;
    }

    public List<StudentResponse> findAll() {
        return studentRepository.findAll().stream().map(studentMapper::toResponse).toList();
    }

    public StudentResponse findById(Long id) {
        return studentRepository.findById(id)
                .map(studentMapper::toResponse)
                .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "Student not found"));
    }
}
