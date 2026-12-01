package com.abhi.exception;

public class ProductOutOfStockException  extends RuntimeException{

	/**
	 * 
	 */
	private static final long serialVersionUID = 1L;
	
	public ProductOutOfStockException() 
	{
		
	}
	
	public ProductOutOfStockException(String msg) 
	{
		super(msg);	
	}

}
