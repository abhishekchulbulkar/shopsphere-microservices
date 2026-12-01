package com.abhi.exception;

public class InventoryServiceUnavailableException extends RuntimeException {

	
	/**
	 * 
	 */
	private static final long serialVersionUID = 1L;
	public InventoryServiceUnavailableException() 
	{
		
		
	}
	public InventoryServiceUnavailableException(String msg) 
	{
		super(msg);
		
	}
}
