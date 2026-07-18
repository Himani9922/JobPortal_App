package com.example.JobPortal_Application.repository;

import org.springframework.data.jpa.repository.JpaRepository;

import com.example.JobPortal_Application.entity.User;

public interface UserRepo extends JpaRepository<User, Long> {
	
	// Custom method (VERY useful for login)
    User findByEmail(String email);
    
}


// Why we extends JpaRepository<Entity, ID> -> to get save(), findById(), findAll(), deleteById() 👉 No SQL needed