package com.example.Shop.controllers;
import org.springframework.ui.Model;
import com.example.Shop.models.User;
import com.example.Shop.services.UserService;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Controller;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;

@RequiredArgsConstructor
@Controller
public class ProfileController {
private final UserService userService;

    @GetMapping("/profile/{id}")
    public String profile(@PathVariable Long id, Model model) {
        User user = userService.findById(id);
        model.addAttribute("user", user);
        return "profile"; // Имя шаблона, например, profile.html
    }
}
