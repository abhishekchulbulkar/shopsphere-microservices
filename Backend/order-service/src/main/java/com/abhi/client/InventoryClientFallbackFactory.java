package com.abhi.client;

import org.springframework.cloud.openfeign.FallbackFactory;
import org.springframework.stereotype.Component;

import com.abhi.exception.InventoryServiceUnavailableException;
@Component
public class InventoryClientFallbackFactory implements FallbackFactory<InventoryClient>{

	@Override
	public InventoryClient create(Throwable cause) {
		
		return new InventoryClient() {
			
			@Override
			public void reduceStock(Long prodId, Integer quantity) {
				throw new InventoryServiceUnavailableException(
                        "Cannot reduce stock because Inventory Service is unavailable"
                );
				
			}
		
			
			@Override
			public Boolean checkStock(Long productId, Integer quantity) {
				
				throw new InventoryServiceUnavailableException(
                        "Inventory Service is unavailable: " + cause.getMessage()
                );
				
				
				
			}


			@Override
			public void restoreStock(Long prodId, Integer quantity) {

			    throw new InventoryServiceUnavailableException(
			        "Cannot restore stock because Inventory Service is unavailable"
			    );
			}
		};
	}

}



/*here inventoryclientfallbackfactory class is implements from the fallback factory it take 
 *  generic of inventory client that is reselecnce4j properties have in propertise files and 
 *  and with the help of open circute breaker enable properties it will run while order service 
 *  talk with the inventory is any suspesious server are down or crashed at that time
 *  it will give the right message and fallback and handle it in professional way 
 *  without taking a request again and again
 * 
 * 
 * 
 * */
