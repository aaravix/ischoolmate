package com.ischoolmate.api.repository;

import java.util.Optional;

import org.springframework.data.jpa.repository.JpaRepository;

import com.ischoolmate.api.entity.Parent;

public interface ParentRepository extends JpaRepository<Parent, Long> {
    Optional<Parent> findByEmailIgnoreCase(String email);
    boolean existsByEmailIgnoreCase(String email);
}
