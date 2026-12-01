package com.abhi.service;

import java.util.List;

import com.abhi.dto.LoginRequest;
import com.abhi.dto.RegisterRequest;
import com.abhi.dto.UserResponse;
import com.abhi.entiry.User;

public interface AuthService {
	
	UserResponse register(RegisterRequest request);
  
  String login(LoginRequest loginRequest);
  List<UserResponse> getAllCustomers();
}
