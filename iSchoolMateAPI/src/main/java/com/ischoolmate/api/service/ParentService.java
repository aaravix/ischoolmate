package com.ischoolmate.api.service;

import java.util.List;

import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.web.server.ResponseStatusException;

import com.ischoolmate.api.dto.ParentResponse;
import com.ischoolmate.api.mapper.ParentMapper;
import com.ischoolmate.api.repository.ParentRepository;

@Service
public class ParentService {

    private final ParentRepository parentRepository;
    private final ParentMapper parentMapper = new ParentMapper();

    public ParentService(ParentRepository parentRepository) {
        this.parentRepository = parentRepository;
    }

    public List<ParentResponse> findAll() {
        return parentRepository.findAll().stream().map(parentMapper::toResponse).toList();
    }

    public ParentResponse findById(Long id) {
        return parentRepository.findById(id)
                .map(parentMapper::toResponse)
                .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "Parent not found"));
    }
}
