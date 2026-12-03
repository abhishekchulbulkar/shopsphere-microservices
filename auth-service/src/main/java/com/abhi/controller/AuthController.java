package com.abhi.controller;

import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.abhi.dto.LoginRequest;
import com.abhi.dto.RegisterRequest;
import com.abhi.dto.UserResponse;
import com.abhi.entiry.User;
import com.abhi.service.AuthService;

@RestController
@RequestMapping("/auth")
public class AuthController {

	
	private final AuthService authService;
	
	public AuthController(AuthService authService) 
	{
		this.authService=authService;
	}
	
	
	@PostMapping("/register")
	public ResponseEntity<UserResponse> register(
	        @RequestBody RegisterRequest request) {

	    return ResponseEntity.ok(authService.register(request));
	}
	   
	   @PostMapping("/login")
	   public ResponseEntity<String> login(@RequestBody LoginRequest request)
	   {
		   	String login = authService.login(request);
		   	return ResponseEntity.ok(login);
	   }
	  
}
