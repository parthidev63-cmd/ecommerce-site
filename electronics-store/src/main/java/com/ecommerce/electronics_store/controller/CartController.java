package com.ecommerce.electronics_store.controller;

import com.ecommerce.electronics_store.model.Cart;
import com.ecommerce.electronics_store.repository.CartRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;
import java.util.List;

@RestController
@RequestMapping("/api/cart")
@CrossOrigin
public class CartController {

    @Autowired
    private CartRepository cartRepository;

    @PostMapping
    public Cart addToCart(@RequestBody Cart cart) {
        return cartRepository.save(cart);
    }
    @GetMapping
    public List<Cart>getCartItems(){
        return cartRepository.findAll();
    }
}