package com.abhi.exception;

public class OrderCancellationException extends RuntimeException {
	
	/**
	 * 
	 */
	private static final long serialVersionUID = 1L;


	public OrderCancellationException() {
		
		
	}
	
	
	public OrderCancellationException(String msg) {
		
		super(msg);
		
	}

}
