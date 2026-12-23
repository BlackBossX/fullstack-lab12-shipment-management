package com.example.shipmentapi;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Pattern;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;
import org.springframework.data.annotation.Id;
import org.springframework.data.mongodb.core.mapping.Document;

@Document(collection = "shipments")
@Data
@NoArgsConstructor
@AllArgsConstructor
public class Shipment {
    @Id
    private String id;
    @NotBlank
    private String senderName;
    @NotBlank
    private String receiverName;
    @NotBlank
    private String destination;
    @NotBlank
    @Pattern(regexp = "PENDING|IN_TRANSIT|DELIVERED")
    private String status;
}
