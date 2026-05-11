package com.example.Shop.services;

import com.example.Shop.models.Cart;
import com.example.Shop.models.CartItem;
import com.example.Shop.models.Product;
import com.example.Shop.repositories.CartItemRepository;
import com.example.Shop.repositories.CartRepository;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.stereotype.Service;

import java.util.Optional;

@RequiredArgsConstructor
@Service
@Slf4j
public class CartService {
    private final CartRepository cartRepository;
    private final CartItemRepository cartItemRepository;

    public Cart getCart(Long userId) {
        return cartRepository.findByUserId(userId).stream().findFirst().orElse(new Cart());
    }

    public void addToCart(Product product, Long userId, int quantity) {


        Cart cart = getCart(userId);

        if (cart.getId() == null) {
            cart.setUserId(userId);
            cart = cartRepository.save(cart); // Сохраняем новую корзину
        }

        Optional<CartItem> existingItem = cart.getItems().stream()
                .filter(item -> item.getProduct().getId().equals(product.getId()))
                .findFirst();

        if (existingItem.isPresent()) {
            // Перезаписываем количество, если превышает доступное
            existingItem.get().setQuantity(quantity);
            log.info("Количество товара с ID: {} в корзине пользователя с ID: {} обновлено на {}.",
                    product.getId(), userId, quantity);
        } else {
            CartItem newItem = new CartItem(product, quantity);
            newItem.setCart(cart);
            cart.getItems().add(newItem);
            cartItemRepository.save(newItem);
            log.info("Товар с ID: {} добавлен в корзину пользователя с ID: {} в количестве {}",
                    product.getId(), userId, quantity);
        }

        cartRepository.save(cart); // Сохраняем изменения в корзине
    }

    public void removeFromCart(Long userId, Long productId) {
        Cart cart = getCart(userId);
        log.info("Попытка удалить товар с ID: {} из корзины пользователя с ID: {}", productId, userId);
        log.info("Содержимое корзины перед удалением: {}", cart.getItems());

        Optional<CartItem> itemToRemove = cart.getItems().stream()
                .filter(item -> item.getProduct().getId().equals(productId))
                .findFirst();

        if (itemToRemove.isPresent()) {
            cart.getItems().remove(itemToRemove.get());
            cartItemRepository.delete(itemToRemove.get()); // Удаляем элемент из базы данных
            cartRepository.save(cart); // Сохраняем изменения в корзине
            log.info("Товар с ID: {} удалён из корзины для пользователя с ID: {}", productId, userId);
        } else {
            log.warn("Товар с ID: {} не найден в корзине пользователя с ID: {}", productId, userId);
        }
    }

    public void clearCart(Long userId) {
        Cart cart = getCart(userId);
        cart.getItems().clear(); // Очищаем элементы корзины
        cartRepository.save(cart); // Сохраняем изменения в корзине
        log.info("Корзина пользователя с ID: {} очищена", userId);
    }
}