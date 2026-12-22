package com.ischoolmate.api.mapper;

import org.springframework.stereotype.Component;

import com.ischoolmate.api.dto.ParentDetails;
import com.ischoolmate.api.dto.StudentDetails;
import com.ischoolmate.api.entity.Parent;
import com.ischoolmate.api.entity.Student;

@Component
public class RegistrationMapper {

    public Student toStudent(StudentDetails details) {
        Student student = new Student();
        student.setFirstName(details.getFirstName().trim());
        student.setLastName(details.getLastName().trim());
        student.setEmail(details.getEmail().trim());
        student.setMobile(details.getMobile().trim());
        student.setClassName(details.getClassName().trim());
        student.setSection(details.getSection().trim());
        student.setAddress(details.getAddress().trim());
        return student;
    }

    public Parent toParent(ParentDetails details) {
        Parent parent = new Parent();
        parent.setFatherName(details.getFatherName().trim());
        parent.setMotherName(details.getMotherName().trim());
        parent.setEmail(details.getEmail().trim());
        parent.setMobile(details.getMobile().trim());
        parent.setRelationship(details.getRelationship());
        return parent;
    }
}
