package com.ecommerce.electronics_store.repository;

import org.springframework.data.jpa.repository.JpaRepository;

import com.ecommerce.electronics_store.model.Cart;

public interface CartRepository extends JpaRepository<Cart, Long> {

    
} 