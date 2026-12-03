package com.abhi.service;

import org.springframework.security.core.userdetails.UserDetailsService;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

import com.abhi.config.JwtService;
import com.abhi.dto.LoginRequest;
import com.abhi.dto.RegisterRequest;
import com.abhi.dto.UserResponse;
import com.abhi.entiry.User;
import com.abhi.repository.UserRepository;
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

	
	
	//register
	 @Override
	 public UserResponse register(RegisterRequest request) {

	     User user = new User();

	     user.setUsername(request.getUsername());
	     user.setPassword(passwordEncoder.encode(request.getPassword()));
	     user.setRole(request.getRole());

	     User savedUser = userRepository.save(user);

	     return new UserResponse(
	         savedUser.getId(),
	         savedUser.getUsername(),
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
		        throw new RuntimeException("Invalid username or password");
		    }

		    return jwtService.generateToken(
		            user.getUsername(),
		            user.getRole()
		    );
	}
	
	
}


//login
	