package com.abhi.repository;

import org.springframework.data.jpa.repository.JpaRepository;

import com.abhi.entity.Order;

public interface OrderRepository extends JpaRepository<Order, Long> {

}