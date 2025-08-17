package com.maissa.StageCloud.dto;

import lombok.Data;

@Data
public class PaymentRequest {

    private int amount;
    private String currency;
}
