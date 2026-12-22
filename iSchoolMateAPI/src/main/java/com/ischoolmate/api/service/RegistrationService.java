package com.ischoolmate.api.service;

import org.springframework.http.HttpStatus;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.server.ResponseStatusException;

import com.ischoolmate.api.dto.ParentDetails;
import com.ischoolmate.api.dto.RegistrationResponse;
import com.ischoolmate.api.dto.RegistrationIdResponse;
import com.ischoolmate.api.dto.StaffRegistrationRequest;
import com.ischoolmate.api.dto.StudentDetails;
import com.ischoolmate.api.dto.StudentRegistrationRequest;
import com.ischoolmate.api.entity.Parent;
import com.ischoolmate.api.entity.Staff;
import com.ischoolmate.api.entity.Student;
import com.ischoolmate.api.entity.StudentParent;
import com.ischoolmate.api.entity.Teacher;
import com.ischoolmate.api.entity.User;
import com.ischoolmate.api.enums.StaffRole;
import com.ischoolmate.api.mapper.RegistrationMapper;
import com.ischoolmate.api.repository.ParentRepository;
import com.ischoolmate.api.repository.StaffRepository;
import com.ischoolmate.api.repository.StudentRepository;
import com.ischoolmate.api.repository.TeacherRepository;
import com.ischoolmate.api.repository.UserRepository;
import com.ischoolmate.api.util.PublicIdGenerator;

import java.util.Locale;

@Service
public class RegistrationService {

    private final StudentRepository studentRepository;
    private final ParentRepository parentRepository;
    private final TeacherRepository teacherRepository;
    private final StaffRepository staffRepository;
    private final UserRepository userRepository;
    private final PasswordEncoder passwordEncoder;
    private final RegistrationMapper registrationMapper;

    public RegistrationService(
            StudentRepository studentRepository,
            ParentRepository parentRepository,
            TeacherRepository teacherRepository,
            StaffRepository staffRepository,
            UserRepository userRepository,
            PasswordEncoder passwordEncoder,
            RegistrationMapper registrationMapper) {
        this.studentRepository = studentRepository;
        this.parentRepository = parentRepository;
        this.teacherRepository = teacherRepository;
        this.staffRepository = staffRepository;
        this.userRepository = userRepository;
        this.passwordEncoder = passwordEncoder;
        this.registrationMapper = registrationMapper;
    }

    @Transactional
    public RegistrationResponse registerStudent(StudentRegistrationRequest request) {
        StudentDetails studentDetails = request.getStudent();
        ParentDetails parentDetails = request.getParent();

        if (studentRepository.existsByEmailIgnoreCase(studentDetails.getEmail().trim())) {
            throw new ResponseStatusException(HttpStatus.CONFLICT, "Student email already exists");
        }
        if (studentRepository.existsByMobileIgnoreCase(studentDetails.getMobile().trim())) {
            throw new ResponseStatusException(HttpStatus.CONFLICT, "Student mobile number already exists");
        }
        Student student = registrationMapper.toStudent(studentDetails);
        String parentEmail = parentDetails.getEmail().trim();
        Parent parent = parentRepository.findByEmailIgnoreCase(parentEmail)
                .orElseGet(() -> registrationMapper.toParent(parentDetails));

        if (student.getUser() == null) {
            student.setUser(createUser(
                    studentDetails.getEmail(),
                    studentDetails.getMobile(),
                    studentDetails.getFirstName() + " " + studentDetails.getLastName()));
        }
        if (parent.getUser() == null) {
            parent.setUser(createUser(
                    parentDetails.getEmail(),
                    parentDetails.getMobile(),
                    parentDetails.getFatherName()));
        }

        if (parent.getId() == null) {
            parentRepository.saveAndFlush(parent);
        } else {
            parentRepository.save(parent);
        }
        studentRepository.saveAndFlush(student);

        StudentParent link = new StudentParent();
        link.setStudent(student);
        link.setParent(parent);
        link.setId(new com.ischoolmate.api.entity.StudentParentId(student.getId(), parent.getId()));
        link.setRelationship(parentDetails.getRelationship());
        link.setPrimaryContact("f");
        link.setPrimary(true);
        student.getStudentParents().add(link);
        parent.getStudentParents().add(link);
        studentRepository.save(student);

        return new RegistrationResponse(student.getId(), parent.getId(),
                "Student and parent registered successfully");
    }

    private User createUser(String email, String number, String fullName) {
        String normalizedEmail = email.trim().toLowerCase(Locale.ROOT);
        return userRepository.findByEmail(normalizedEmail)
                .orElseGet(() -> {
                    User user = new User();
                    user.setUserId(PublicIdGenerator.generate());
                    user.setEmail(normalizedEmail);
                    user.setNumber(number.trim());
                    user.setRoleId(1L);
                    user.setFullName(fullName.trim());
                    user.setPasswordHash(passwordEncoder.encode("ChangeMe@123"));
                    user.setActive(true);
                    return userRepository.save(user);
                });
    }

    @Transactional
    public RegistrationIdResponse registerTeacher(StaffRegistrationRequest request) {
        request.setRole(StaffRole.TEACHER);
        Teacher teacher = toTeacher(request);
        if (teacherRepository.existsByEmailIgnoreCase(teacher.getEmail())) {
            throw new ResponseStatusException(HttpStatus.CONFLICT, "Teacher email already exists");
        }
        teacherRepository.save(teacher);
        return new RegistrationIdResponse(teacher.getId(), "TEACHER", "Teacher registered successfully");
    }

    @Transactional
    public RegistrationIdResponse registerStaff(StaffRegistrationRequest request) {
        request.setRole(StaffRole.STAFF);
        Staff staff = toStaff(request);
        if (staffRepository.existsByEmailIgnoreCase(staff.getEmail())) {
            throw new ResponseStatusException(HttpStatus.CONFLICT, "Staff email already exists");
        }
        staffRepository.save(staff);
        return new RegistrationIdResponse(staff.getId(), "STAFF", "Staff registered successfully");
    }

    private Teacher toTeacher(StaffRegistrationRequest request) {
        Teacher teacher = new Teacher();
        mapCommon(request, teacher);
        return teacher;
    }

    private Staff toStaff(StaffRegistrationRequest request) {
        Staff staff = new Staff();
        mapCommon(request, staff);
        return staff;
    }

    private void mapCommon(StaffRegistrationRequest request, Object target) {
        if (target instanceof Teacher teacher) {
            teacher.setRole(request.getRole());
            teacher.setFullName(request.getFullName().trim());
            teacher.setEmail(request.getEmail().trim());
            teacher.setMobile(request.getMobile().trim());
            teacher.setAddress(request.getAddress().trim());
            mapEmergencyContact(request, teacher);
        } else if (target instanceof Staff staff) {
            staff.setRole(request.getRole());
            staff.setFullName(request.getFullName().trim());
            staff.setEmail(request.getEmail().trim());
            staff.setMobile(request.getMobile().trim());
            staff.setAddress(request.getAddress().trim());
            mapEmergencyContact(request, staff);
        }
    }

    private void mapEmergencyContact(StaffRegistrationRequest request, Teacher teacher) {
        if (request.getEmergencyContact() == null) {
            return;
        }
        var contact = request.getEmergencyContact();
        teacher.setEmergencyContactName(contact.getContactName());
        teacher.setEmergencyContactRelationship(contact.getRelationship());
        teacher.setEmergencyContactMobile(contact.getMobile());
        teacher.setEmergencyContactEmail(contact.getEmail());
    }

    private void mapEmergencyContact(StaffRegistrationRequest request, Staff staff) {
        if (request.getEmergencyContact() == null) {
            return;
        }
        var contact = request.getEmergencyContact();
        staff.setEmergencyContactName(contact.getContactName());
        staff.setEmergencyContactRelationship(contact.getRelationship());
        staff.setEmergencyContactMobile(contact.getMobile());
        staff.setEmergencyContactEmail(contact.getEmail());
    }
}
