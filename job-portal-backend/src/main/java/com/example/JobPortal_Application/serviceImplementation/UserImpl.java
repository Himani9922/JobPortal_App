package com.example.JobPortal_Application.serviceImplementation;

import java.util.Optional;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;

import com.example.JobPortal_Application.entity.User;
import com.example.JobPortal_Application.repository.UserRepo;
import com.example.JobPortal_Application.service.UserService;

@Service
public class UserImpl implements UserService {

    @Autowired
    private UserRepo userRepo;

    private BCryptPasswordEncoder encoder = new BCryptPasswordEncoder();

    // ✅ REGISTER USER
    @Override
    public User registerUser(User user) {

        System.out.println("PASSWORD RECEIVED: " + user.getPassword());

        // check if email exists
        User existingUser = userRepo.findByEmail(user.getEmail());

        if (existingUser != null) {
            throw new RuntimeException("Email already exists!!");
        }

        user.setRole(user.getRole().toUpperCase());

        // ✅ encrypt password
        user.setPassword(encoder.encode(user.getPassword()));

        return userRepo.save(user);
    }

    // ✅ LOGIN USER
    @Override
    public User loginuser(String email, String password) {

        User user = userRepo.findByEmail(email);

        // ✅ FIX: null check FIRST
        if (user == null) {
            throw new RuntimeException("User not found!");
        }

        // debug logs (ok for now)
        System.out.println("ENTERED PASSWORD: " + password);
        System.out.println("DB PASSWORD: " + user.getPassword());

        // ✅ password match
        if (!encoder.matches(password, user.getPassword())) {
            throw new RuntimeException("Invalid Password!");
        }

        return user;
    }

    // ✅ GET USER BY ID
    @Override
    public User getUserById(Long id) {

        Optional<User> optionalUser = userRepo.findById(id);

        if (optionalUser.isEmpty()) {
            throw new RuntimeException("User not found!");
        }

        return optionalUser.get();
    }
    
    @Override
    public void deleteUser(Long id) {

        User user = userRepo.findById(id)
                .orElseThrow(() ->
                        new RuntimeException("User not found"));

        userRepo.delete(user);
    }
}