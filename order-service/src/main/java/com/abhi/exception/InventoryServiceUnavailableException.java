package com.abhi.exception;

public class InventoryServiceUnavailableException extends RuntimeException {

	
	public InventoryServiceUnavailableException() 
	{
		
		
	}
	public InventoryServiceUnavailableException(String msg) 
	{
		super(msg);
		
	}
}
