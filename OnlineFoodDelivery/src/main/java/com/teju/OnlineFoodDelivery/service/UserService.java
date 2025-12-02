package com.teju.OnlineFoodDelivery.service;

import com.teju.OnlineFoodDelivery.io.UserRequest;
import com.teju.OnlineFoodDelivery.io.UserResponse;

public interface UserService {

    UserResponse registerUser(UserRequest request);

    String findByUserId();
}
