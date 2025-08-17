package com.maissa.StageCloud.Service;


import com.maissa.StageCloud.Model.Role;
import com.maissa.StageCloud.Model.User;
import org.springframework.security.core.userdetails.UserDetailsService;

import java.util.List;


public interface UserService {
    UserDetailsService UserDetailsService();
    List<User> getAllUsers();
    boolean deleteUserById(Integer id);
    long countUsersByRole(Role role);
}
