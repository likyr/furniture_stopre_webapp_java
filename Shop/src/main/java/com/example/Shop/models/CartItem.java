package com.example.Shop.models;

import com.example.Shop.models.Product;
import jakarta.persistence.*;
import lombok.Getter;
import lombok.Setter;

@Getter
@Setter
@Entity
@Table(name = "cart_item")
public class CartItem {

    @Id
    @GeneratedValue(strategy = GenerationType.AUTO) // Автоинкремент для ID
    private Long id;
    private Long userId;

    @ManyToOne(fetch = FetchType.LAZY) // Связь с Cart
    @JoinColumn(name = "cart_id") // Имя поля в таблице cart_item для связи
    private com.example.Shop.models.Cart cart;

    @ManyToOne(fetch = FetchType.LAZY) // Связь с Product
    @JoinColumn(name = "product_id")
    private Product product;

    private int quantity;

    public CartItem() {}

    public CartItem(Product product, int quantity) {
        this.product = product;
        this.quantity = quantity;
    }


}