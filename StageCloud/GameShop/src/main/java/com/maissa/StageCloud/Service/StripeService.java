package com.maissa.StageCloud.Service;

import com.stripe.exception.StripeException;

import java.util.Map;

public interface StripeService {

    Map<String, Object> createPaymentIntent(int amount, String currency) throws StripeException;
}
