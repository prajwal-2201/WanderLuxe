package com.tours.booking.service;

import com.tours.booking.dto.LoginRequest;
import com.tours.booking.dto.SignupRequest;
import com.tours.booking.model.User;

import java.util.List;

public interface UserService {
    User registerUser(SignupRequest signupRequest);
    User loginUser(LoginRequest loginRequest); // For basic impl; real real uses AuthenticationManager
    User getUserById(String id);
    User getUserByEmail(String email);
    List<User> getAllUsers();
    User updateUserProfile(String id, User updatedUser);
}
