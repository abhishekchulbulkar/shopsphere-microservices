package com.abhi.exception;

public class InvalidOrderStatusException extends RuntimeException {
	
	/**
	 * 
	 */
	private static final long serialVersionUID = 1L;
	public InvalidOrderStatusException() {
		
	}
public InvalidOrderStatusException(String msg) {

		super(msg);
	
	
	}



}
