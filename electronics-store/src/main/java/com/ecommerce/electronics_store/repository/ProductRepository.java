package com.ecommerce.electronics_store.repository;


import com.ecommerce.electronics_store.model.Product;
import org.springframework.data.jpa.repository.JpaRepository;

public interface ProductRepository extends JpaRepository<Product, Long> {
    
}

