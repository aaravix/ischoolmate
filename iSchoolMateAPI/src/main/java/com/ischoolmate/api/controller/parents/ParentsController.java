package com.ischoolmate.api.controller.parents;

import java.util.List;

import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.ischoolmate.api.dto.ParentResponse;
import com.ischoolmate.api.service.ParentService;

@RestController
@RequestMapping("/api/parents")
public class ParentsController {

    private final ParentService parentService;

    public ParentsController(ParentService parentService) {
        this.parentService = parentService;
    }

    @GetMapping
    public List<ParentResponse> list() {
        return parentService.findAll();
    }

    @GetMapping("/{id}")
    public ParentResponse get(@PathVariable Long id) {
        return parentService.findById(id);
    }
}
