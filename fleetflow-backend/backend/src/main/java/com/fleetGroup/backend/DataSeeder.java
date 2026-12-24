package com.fleetGroup.backend;

import com.fleetGroup.backend.model.*;
import com.fleetGroup.backend.repository.*;
import org.springframework.boot.CommandLineRunner;
import org.springframework.stereotype.Component;

@Component
public class DataSeeder implements CommandLineRunner {

    private final CompanyRepository companies;
    private final DriverRepository drivers;
    private final VehicleRepository vehicles;
    private final AppUserRepository users;
    private final PasswordEncoder encoder;

    public DataSeeder(CompanyRepository companies, DriverRepository drivers,
                      VehicleRepository vehicles, AppUserRepository users,
                      PasswordEncoder encoder) {
        this.companies = companies;
        this.drivers = drivers;
        this.vehicles = vehicles;
        this.users = users;
        this.encoder = encoder;
    }

    @Override
    public void run(String... args) {
        if (companies.count() > 0) return;

        Company acme = companies.save(new Company(null, "Acme Logistics", "12 Marina Rd, Lagos", "08000000000"));

        users.save(new AppUser(null, "admin", "admin@acme.com",
                encoder.encode("admin123"), UserRole.ADMIN, acme));

        Driver ada = drivers.save(new Driver(null, "Ada Obi", "LIC-001", acme));

        vehicles.save(new Vehicle(null, "ABC-123", "Toyota Hilux", VehicleStatus.IN_USE, ada, acme));
        vehicles.save(new Vehicle(null, "XYZ-789", "Ford Transit", VehicleStatus.AVAILABLE, null, acme));
    }
}