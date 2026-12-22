package com.ischoolmate.api.entity;

import com.ischoolmate.api.enums.Relationship;
import com.ischoolmate.api.enums.StaffRole;
import com.ischoolmate.api.util.PublicIdGenerator;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.EnumType;
import jakarta.persistence.Enumerated;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.Table;
import jakarta.persistence.PrePersist;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

@Getter
@Setter
@NoArgsConstructor
@Entity
@Table(name = "staff")
public class Staff {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(name = "staff_id", nullable = false, unique = true)
    private String staffId;

    @Enumerated(EnumType.STRING)
    @Column(nullable = false)
    private StaffRole role;

    @Column(name = "full_name", nullable = false)
    private String fullName;

    @Column(nullable = false, unique = true)
    private String email;

    @Column(nullable = false)
    private String mobile;

    @Column(nullable = false)
    private String address;

    @Column(name = "emergency_contact_name")
    private String emergencyContactName;

    @Enumerated(EnumType.STRING)
    @Column(name = "emergency_contact_relationship")
    private Relationship emergencyContactRelationship;

    @Column(name = "emergency_contact_mobile")
    private String emergencyContactMobile;

    @Column(name = "emergency_contact_email")
    private String emergencyContactEmail;

    @PrePersist
    void generateStaffId() {
        if (staffId == null || staffId.isBlank()) {
            staffId = PublicIdGenerator.generate();
        }
    }
}
