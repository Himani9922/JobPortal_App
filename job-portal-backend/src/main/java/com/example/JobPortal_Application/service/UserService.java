package com.example.JobPortal_Application.service;

import com.example.JobPortal_Application.entity.User;

public interface UserService {
	User registerUser(User user);
	
	User loginuser(String email, String password);
	
	User getUserById(Long id);
	
	void deleteUser(Long id);
	
	
}
