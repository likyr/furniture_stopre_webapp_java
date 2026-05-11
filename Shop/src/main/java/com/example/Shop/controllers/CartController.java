package com.example.Shop.controllers;

import com.example.Shop.models.Cart;
import com.example.Shop.models.User;
import com.example.Shop.models.Product;
import com.example.Shop.services.CartService;
import com.example.Shop.services.ProductService;
import lombok.RequiredArgsConstructor;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.stereotype.Controller;
import org.springframework.ui.Model;
import org.springframework.web.bind.annotation.*;

@Controller
@RequiredArgsConstructor
public class CartController {
    private final CartService cartService;
    private final ProductService productsService;

    @PostMapping("/cart/add/{id}")
    public String addToCart(@PathVariable String id,
                            @RequestParam int quantity,
                            @AuthenticationPrincipal User user) {
        Long productId;
        try {
            productId = Long.parseLong(id.replaceAll("[^\\d]", "").trim());
        } catch (NumberFormatException e) {
            return "error";
        }

        // Получаем продукт из сервиса
        Product product = productsService.getProductById(productId);
        if (product == null) {
            return "error"; // Продукт не найден
        }

        // Добавляем товар в корзину с указанным количеством
        cartService.addToCart(product, user.getId(), quantity);
        return "redirect:/cart";
    }

    @PostMapping("/cart/remove/{id}")
    public String removeFromCart(@PathVariable String id, @AuthenticationPrincipal User user) {
        Long productId;
        try {
            productId = Long.parseLong(id.replaceAll("[^\\d]", "").trim());
        } catch (NumberFormatException e) {
            return "error";
        }

        productsService.removeFromCart(user.getId(), productId);
        return "redirect:/cart";
    }

    @GetMapping("/cart")
    public String viewCart(@AuthenticationPrincipal User user, Model model) {
        Cart cart = cartService.getCart(user.getId());
        model.addAttribute("cart", cart);
        return "cart";
    }
}