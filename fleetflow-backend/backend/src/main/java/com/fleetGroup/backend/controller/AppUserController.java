package com.fleetGroup.backend.controller;

import com.fleetGroup.backend.model.AppUser;
import com.fleetGroup.backend.repository.AppUserRepository;
import org.springframework.http.*;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.web.bind.annotation.*;
import java.util.List;

@RestController
@RequestMapping("/api/users")
public class AppUserController {

    private final AppUserRepository repo;
    private final PasswordEncoder encoder;

    public AppUserController(AppUserRepository repo, PasswordEncoder encoder) {
        this.repo = repo;
        this.encoder = encoder;
    }

    @GetMapping
    public List<AppUser> all() { return repo.findAll(); }

    @GetMapping("/{id}")
    public ResponseEntity<AppUser> one(@PathVariable Long id) {
        return repo.findById(id).map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }

    // GET /api/users/by-username/sam
    @GetMapping("/by-username/{username}")
    public ResponseEntity<AppUser> byUsername(@PathVariable String username) {
        return repo.findByUsername(username)
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }

    // GET /api/users?companyId=1
    @GetMapping(params = "companyId")
    public List<AppUser> byCompany(@RequestParam Long companyId) {
        return repo.findByCompanyId(companyId);
    }

    @PostMapping
    @ResponseStatus(HttpStatus.CREATED)
    public AppUser create(@RequestBody AppUser u) {
        u.setId(null);
        u.setPassword(encoder.encode(u.getPassword()));   // never store plain text
        return repo.save(u);
    }

    @PutMapping("/{id}")
    public ResponseEntity<AppUser> update(@PathVariable Long id, @RequestBody AppUser in) {
        return repo.findById(id).map(u -> {
            u.setUsername(in.getUsername());
            u.setEmail(in.getEmail());
            u.setRole(in.getRole());
            u.setCompany(in.getCompany());
            if (in.getPassword() != null && !in.getPassword().isBlank()) {
                u.setPassword(encoder.encode(in.getPassword()));  // only if a new one is sent
            }
            return ResponseEntity.ok(repo.save(u));
        }).orElse(ResponseEntity.notFound().build());
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> delete(@PathVariable Long id) {
        if (!repo.existsById(id)) return ResponseEntity.notFound().build();
        repo.deleteById(id);
        return ResponseEntity.noContent().build();
    }
}