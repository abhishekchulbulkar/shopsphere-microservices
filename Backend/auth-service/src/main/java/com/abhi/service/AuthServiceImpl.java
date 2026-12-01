package com.abhi.service;

import org.springframework.security.authentication.BadCredentialsException;
import org.springframework.security.core.userdetails.UserDetailsService;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

import com.abhi.config.JwtService;
import com.abhi.dto.LoginRequest;
import com.abhi.dto.RegisterRequest;
import com.abhi.dto.UserResponse;
import com.abhi.entiry.User;
import com.abhi.repository.UserRepository;
import java.util.List;
@Service
public class AuthServiceImpl implements AuthService{

	private final UserRepository userRepository;
	private final PasswordEncoder passwordEncoder; //it will convert to plain text to encoding 	
	private final JwtService jwtService;
	
	 public AuthServiceImpl(
	            UserRepository userRepository,
	            PasswordEncoder passwordEncoder,
	            JwtService jwtService) {

	        this.userRepository = userRepository;
	        this.passwordEncoder = passwordEncoder;
	        this.jwtService=jwtService;
	    }

	// Register new user
	
	 @Override
	 public UserResponse register(RegisterRequest request) {

	     if (userRepository.findByUsername(request.getUsername()).isPresent()) {
	         throw new IllegalArgumentException("Username already exists");
	     }

	     if (userRepository.findByEmail(request.getEmail()).isPresent()) {
	         throw new IllegalArgumentException("Email already exists");
	     }

	     User user = new User();

	     user.setFullName(request.getFullName());
	     user.setUsername(request.getUsername());
	     user.setEmail(request.getEmail());
	     user.setPassword(passwordEncoder.encode(request.getPassword()));
	     user.setRole("USER");

	     User savedUser = userRepository.save(user);
	     return new UserResponse(
	    		    savedUser.getId(),
	    		    savedUser.getFullName(),
	    		    savedUser.getUsername(),
	    		    savedUser.getEmail(),
	    		    savedUser.getRole()
	    		);
	 }

	//login
	@Override
	public String login(LoginRequest loginRequest) {
		 User user = userRepository
		            .findByUsername(loginRequest.getUsername())
		            .orElseThrow(() ->
		                    new RuntimeException("Invalid username or password")
		            );

		    boolean passwordMatches = passwordEncoder.matches(
		    		loginRequest.getPassword(),
		            user.getPassword()
		    );

		    if (!passwordMatches) {
		    	throw new BadCredentialsException("Invalid username or password");
		    }

		    return jwtService.generateToken(
		            user.getUsername(),
		            user.getRole()
		    );
	}
	
	@Override
	public List<UserResponse> getAllCustomers() {

	    return userRepository.findAll()
	            .stream()
	            .map(user -> new UserResponse(
	                    user.getId(),
	                    user.getFullName(),
	                    user.getUsername(),
	                    user.getEmail(),
	                    user.getRole()
	            ))
	            .toList();
	}
	
	
}


//login
	