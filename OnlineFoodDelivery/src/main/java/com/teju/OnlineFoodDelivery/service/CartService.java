package com.teju.OnlineFoodDelivery.service;

import com.teju.OnlineFoodDelivery.io.CartRequest;
import com.teju.OnlineFoodDelivery.io.CartResponse;

public interface CartService {

    CartResponse addToCart(CartRequest request);

    CartResponse getCart();

    void clearCart();

    CartResponse removeFromCart(CartRequest cartRequest);
}

