package com.maissa.StageCloud.Controller;


import com.maissa.StageCloud.Model.Role;
import com.maissa.StageCloud.Model.User;
import com.maissa.StageCloud.Service.UserService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/v1/user")
@RequiredArgsConstructor
public class UserController {
    private final UserService userService;

    @GetMapping
    public ResponseEntity<String> sayHello() {
        return ResponseEntity.ok("Hello User");
    }

    @GetMapping("/Listusers")
    public List<User> getAllUsers() {
        return userService.getAllUsers();
    }

    @DeleteMapping("/delete/{id}")
    public ResponseEntity<String> deleteUser(@PathVariable Integer id) {
        boolean deleted = userService.deleteUserById(id);
        if (deleted) {
            return ResponseEntity.ok("Utilisateur supprimé avec succès.");
        } else {
            return ResponseEntity.status(404).body("Utilisateur non trouvé.");
        }
    }
    @GetMapping("/count-users")
    public ResponseEntity<Long> countUsers() {
        long count = userService.countUsersByRole(Role.USER);
        return ResponseEntity.ok(count);
    }

}
