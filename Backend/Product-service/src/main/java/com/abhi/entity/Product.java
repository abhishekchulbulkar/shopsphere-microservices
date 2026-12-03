//step 1 create entity
package com.abhi.entity;

import java.math.BigDecimal;

import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.Table;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;
import jakarta.persistence.Column;
@Entity
@AllArgsConstructor
@NoArgsConstructor
@Data	
@Table(name = "product")   //create a table name product in database
public class Product {
   @Id
   @GeneratedValue(strategy = GenerationType.IDENTITY)
   private long id ;
   
   private String name;
   
   private String description;
   
   private BigDecimal price;  //for money we preferd
   
   private int quantity ;
   
   @Column(length = 1000)
   private String imageUrl;

   private String imagePublicId;
   
   @Column(length = 100)
   private String category;
   


}





/*
 * 
 * this is a entity class which is having a lobok dependancy to create a automatically geter
 * setter and no argumnet constructur and this is entiry  class and automatically create a
 * table in database 
 * 
 * 
 * */
 