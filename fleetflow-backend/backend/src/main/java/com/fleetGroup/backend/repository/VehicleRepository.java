package com.fleetGroup.backend.repository;

import com.fleetGroup.backend.model.*;
import org.springframework.data.jpa.repository.*;
import org.springframework.data.repository.query.Param;
import java.util.List;

public interface VehicleRepository extends JpaRepository<Vehicle, Long> {

    // 1. Derived query: Spring writes the SQL from the method name
    List<Vehicle> findByStatus(VehicleStatus status);

    // 2. JPQL: query written against your classes, not tables
    @Query("SELECT v FROM Vehicle v WHERE v.model LIKE %:text%")
    List<Vehicle> searchByModel(@Param("text") String text);

    // 3. Native SQL: real SQL, if you want to write it yourself
    @Query(value = "SELECT * FROM vehicles WHERE driver_id IS NULL", nativeQuery = true)
    List<Vehicle> findUnassigned();

    List<Vehicle> findByCompanyId(Long companyId);
}