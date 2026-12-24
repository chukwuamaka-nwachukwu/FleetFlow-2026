package com.fleetGroup.backend.controller;

import com.fleetGroup.backend.model.*;
import com.fleetGroup.backend.repository.VehicleRepository;
import org.springframework.http.*;
import org.springframework.web.bind.annotation.*;
import java.util.List;

@RestController
@RequestMapping("/api/vehicles")
public class VehicleController {

    private final VehicleRepository repo;
    public VehicleController(VehicleRepository repo) { this.repo = repo; }

    @GetMapping
    public List<Vehicle> all() { return repo.findAll(); }

    @GetMapping("/available")
    public List<Vehicle> available() { return repo.findByStatus(VehicleStatus.AVAILABLE); }

    @GetMapping("/{id}")
    public ResponseEntity<Vehicle> one(@PathVariable Long id) {
        return repo.findById(id).map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }

    @PostMapping
    @ResponseStatus(HttpStatus.CREATED)
    public Vehicle create(@RequestBody Vehicle v) {
        v.setId(null);
        return repo.save(v);
    }

    @PutMapping("/{id}")
    public ResponseEntity<Vehicle> update(@PathVariable Long id, @RequestBody Vehicle in) {
        return repo.findById(id).map(v -> {
            v.setPlateNumber(in.getPlateNumber());
            v.setModel(in.getModel());
            v.setStatus(in.getStatus());
            v.setDriver(in.getDriver());
            v.setCompany(in.getCompany());
            return ResponseEntity.ok(repo.save(v));
        }).orElse(ResponseEntity.notFound().build());
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> delete(@PathVariable Long id) {
        if (!repo.existsById(id)) return ResponseEntity.notFound().build();
        repo.deleteById(id);
        return ResponseEntity.noContent().build();
    }
}