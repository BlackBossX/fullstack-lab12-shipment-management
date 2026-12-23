package com.example.shipmentapi;

import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import java.util.List;

@CrossOrigin(origins = "http://localhost:3000")
@RestController
@RequestMapping("/api/shipments")
public class ShipmentController {
    private final ShipmentRepository repository;
    public ShipmentController(ShipmentRepository repository) { this.repository = repository; }
    @GetMapping
    public List<Shipment> getAll() { return repository.findAll(); }
    @GetMapping("/{id}")
    public ResponseEntity<Shipment> getById(@PathVariable String id) {
        return repository.findById(id).map(ResponseEntity::ok).orElse(ResponseEntity.notFound().build());
    }
    @PostMapping
    public ResponseEntity<Shipment> create(@Valid @RequestBody Shipment shipment) {
        shipment.setId(null);
        return ResponseEntity.status(HttpStatus.CREATED).body(repository.save(shipment));
    }
    @PutMapping("/{id}")
    public ResponseEntity<Shipment> update(@PathVariable String id, @Valid @RequestBody Shipment shipment) {
        return repository.findById(id).map(existing -> {
            existing.setSenderName(shipment.getSenderName());
            existing.setReceiverName(shipment.getReceiverName());
            existing.setDestination(shipment.getDestination());
            existing.setStatus(shipment.getStatus());
            return ResponseEntity.ok(repository.save(existing));
        }).orElse(ResponseEntity.notFound().build());
    }
    @DeleteMapping("/{id}")
    public ResponseEntity<Void> delete(@PathVariable String id) {
        if (!repository.existsById(id)) return ResponseEntity.notFound().build();
        repository.deleteById(id);
        return ResponseEntity.noContent().build();
    }
}
