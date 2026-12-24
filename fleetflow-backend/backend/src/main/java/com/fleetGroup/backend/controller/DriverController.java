package com.fleetGroup.backend.controller;

import com.fleetGroup.backend.model.Driver;
import com.fleetGroup.backend.repository.DriverRepository;
import org.springframework.http.*;
import org.springframework.web.bind.annotation.*;
import java.util.List;

@RestController
@RequestMapping("/api/drivers")
public class DriverController {

    private final DriverRepository repo;

    public DriverController(DriverRepository repo) {
        this.repo = repo;
    }

    @GetMapping
    public List<Driver> all() {
        return repo.findAll();
    }

    @GetMapping("/{id}")
    public ResponseEntity<Driver> one(@PathVariable Long id) {
        return repo.findById(id).map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }

    @GetMapping(params = "companyId")
    public List<Driver> byCompany(@RequestParam Long companyId) {
        return repo.findByCompanyId(companyId);
    }

    @PostMapping
    @ResponseStatus(HttpStatus.CREATED)
    public Driver create(@RequestBody Driver d) {
        d.setId(null);                      // force an insert
        return repo.save(d);
    }

    @PutMapping("/{id}")
    public ResponseEntity<Driver> update(@PathVariable Long id, @RequestBody Driver in) {
        return repo.findById(id).map(d -> {
            d.setFullName(in.getFullName());
            d.setLicenseNumber(in.getLicenseNumber());
            d.setCompany(in.getCompany());
            return ResponseEntity.ok(repo.save(d));
        }).orElse(ResponseEntity.notFound().build());
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> delete(@PathVariable Long id) {
        if (!repo.existsById(id)) return ResponseEntity.notFound().build();
        repo.deleteById(id);
        return ResponseEntity.noContent().build();
    }
}