package com.fleetGroup.backend.model;

import jakarta.persistence.*;
import lombok.*;

@Entity                       // "this class is a table"
@Table(name = "drivers")      // table name
@Getter @Setter @NoArgsConstructor @AllArgsConstructor
public class Driver {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)  // auto-increment
    private Long id;

    @Column(nullable = false)
    private String fullName;

    @Column(unique = true)
    private String licenseNumber;

    @ManyToOne
    @JoinColumn(name = "company_id")
    private Company company;
}