package com.fleetGroup.backend.controller;

import com.fleetGroup.backend.model.Company;
import com.fleetGroup.backend.repository.CompanyRepository;
import org.springframework.http.*;
import org.springframework.web.bind.annotation.*;
import java.util.List;

@RestController
@RequestMapping("/api/companies")
public class CompanyController {

    private final CompanyRepository repo;
    public CompanyController(CompanyRepository repo) { this.repo = repo; }

    @GetMapping
    public List<Company> all() { return repo.findAll(); }

    @GetMapping("/{id}")
    public ResponseEntity<Company> one(@PathVariable Long id) {
        return repo.findById(id).map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }

    @PostMapping
    @ResponseStatus(HttpStatus.CREATED)
    public Company create(@RequestBody Company c) {
        c.setId(null);                      // force an insert
        return repo.save(c);
    }

    @PutMapping("/{id}")
    public ResponseEntity<Company> update(@PathVariable Long id, @RequestBody Company in) {
        return repo.findById(id).map(c -> {
            c.setName(in.getName());
            c.setAddress(in.getAddress());
            c.setPhone(in.getPhone());
            return ResponseEntity.ok(repo.save(c));
        }).orElse(ResponseEntity.notFound().build());
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> delete(@PathVariable Long id) {
        if (!repo.existsById(id)) return ResponseEntity.notFound().build();
        repo.deleteById(id);
        return ResponseEntity.noContent().build();
    }
}