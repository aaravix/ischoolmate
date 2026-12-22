package com.ischoolmate.api.repository;

import org.springframework.data.jpa.repository.JpaRepository;

import com.ischoolmate.api.entity.Staff;

public interface StaffRepository extends JpaRepository<Staff, Long> {
    boolean existsByEmailIgnoreCase(String email);
}
