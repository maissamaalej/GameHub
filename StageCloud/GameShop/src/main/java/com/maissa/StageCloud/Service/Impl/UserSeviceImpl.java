package com.maissa.StageCloud.Service.Impl;
import com.maissa.StageCloud.Model.Role;
import com.maissa.StageCloud.Model.User;
import com.maissa.StageCloud.Repository.UserRepository;
import com.maissa.StageCloud.Service.UserService;
import lombok.RequiredArgsConstructor;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.security.core.userdetails.UserDetailsService;
import org.springframework.security.core.userdetails.UsernameNotFoundException;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
@RequiredArgsConstructor
public class UserSeviceImpl implements UserService {

    private final UserRepository userRepository;


    @Override
    public UserDetailsService UserDetailsService ()
    {
        return new UserDetailsService() {

            @Override
            public UserDetails loadUserByUsername(String username)
            {
               return userRepository.findByEmail(username).orElseThrow(()-> new UsernameNotFoundException("User not found"));
            }
        };
    }
    @Override
    public List<User> getAllUsers()
    {
        return userRepository.findAll();
    }

    public boolean deleteUserById(Integer id) {
        if (userRepository.existsById(id)) {
            userRepository.deleteById(id);
            return true;
        } else {
            return false;
        }
    }
    public long countUsersByRole(Role role) {
        return userRepository.countByRole(role);
    }



}
