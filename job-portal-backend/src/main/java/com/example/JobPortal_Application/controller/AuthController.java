package com.example.JobPortal_Application.controller;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import com.example.JobPortal_Application.entity.User;
import com.example.JobPortal_Application.repository.UserRepo;
import com.example.JobPortal_Application.response.ResponseStructure;
import com.example.JobPortal_Application.service.UserService;
import org.springframework.web.multipart.MultipartFile;

import java.io.File;
import java.io.IOException;
//import org.springframework.web.multipart.MultipartFile;
import java.nio.file.Files;
import java.nio.file.Path;
import java.nio.file.Paths;

@CrossOrigin(origins = "http://localhost:3000")
@RestController
@RequestMapping("/auth")
public class AuthController {

    @Autowired
    private UserService userService;

    @Autowired
    private UserRepo userRepository;

    /* REGISTER */

    @PostMapping("/register")
    public ResponseStructure<User> register(@RequestBody User user) {

        User saveUser = userService.registerUser(user);

        ResponseStructure<User> response = new ResponseStructure<>();
        response.setMessage("User registered successfully");
        response.setStatusCode(200);
        response.setData(saveUser);

        return response;
    }

    /* LOGIN */

    @PostMapping("/login")
    public ResponseStructure<User> login(@RequestBody User user) {

        User loginUser =
                userService.loginuser(user.getEmail(), user.getPassword());

        ResponseStructure<User> response = new ResponseStructure<>();
        response.setMessage("Login successful");
        response.setStatusCode(200);
        response.setData(loginUser);

        return response;
    }

    /* GET PROFILE */

    @GetMapping("/profile/{id}")
    public ResponseStructure<User> getProfile(@PathVariable Long id) {

        User user = userRepository.findById(id).orElseThrow();

        ResponseStructure<User> response = new ResponseStructure<>();
        response.setMessage("Profile fetched successfully");
        response.setStatusCode(200);
        response.setData(user);

        return response;
    }

    /* UPDATE PROFILE */
    @PutMapping("/profile/{id}")
    public ResponseStructure<User> updateProfile(
            @PathVariable Long id,
            @RequestBody User updatedUser) {

        User user = userRepository.findById(id).orElseThrow();

        user.setUserName(updatedUser.getUserName());
        user.setHeadline(updatedUser.getHeadline());
        user.setBio(updatedUser.getBio());
        user.setLocation(updatedUser.getLocation());
        user.setPhone(updatedUser.getPhone());
        user.setSkills(updatedUser.getSkills());
        user.setEducation(updatedUser.getEducation());
        user.setExperience(updatedUser.getExperience());
        user.setProjects(updatedUser.getProjects());
        user.setPublications(updatedUser.getPublications());
        user.setResumeUrl(updatedUser.getResumeUrl());
        user.setProfileImage(updatedUser.getProfileImage());
        user.setCompanyName(updatedUser.getCompanyName());
        user.setDesignation(updatedUser.getDesignation());
        user.setCompanyLogo(
        	    updatedUser.getCompanyLogo()
        	);
        user.setCompanyDescription(
            updatedUser.getCompanyDescription()
        );
        User savedUser = userRepository.save(user);

        ResponseStructure<User> response = new ResponseStructure<>();
        response.setMessage("Profile updated successfully");
        response.setStatusCode(200);
        response.setData(savedUser);

        return response;
    }
    
    @DeleteMapping("/delete/{id}")
    public ResponseStructure<String> deleteUser(
            @PathVariable Long id) {

        userService.deleteUser(id);

        ResponseStructure<String> response =
                new ResponseStructure<>();

        response.setMessage("Account deleted successfully");
        response.setStatusCode(200);
        response.setData("Deleted");

        return response;
    }
    
    @PostMapping("/upload-resume/{userId}")
    public ResponseStructure<String> uploadResume(
            @PathVariable Long userId,
            @RequestParam("file") MultipartFile file)
            throws IOException {

        User user = userRepository.findById(userId)
                .orElseThrow();

        String uploadDir = "C:/JobPortalUploads/resumes/";

        File directory = new File(uploadDir);

        if (!directory.exists()) {
            directory.mkdirs();
        }

        String fileName =
                userId + "_" + file.getOriginalFilename();

        file.transferTo(
                new File(uploadDir + fileName));

        user.setResumeUrl(fileName);

        userRepository.save(user);

        ResponseStructure<String> response =
                new ResponseStructure<>();

        response.setMessage("Resume uploaded successfully");
        response.setStatusCode(200);
        response.setData(fileName);

        return response;
    }    
    
    @PostMapping("/upload-profile-image/{userId}")
    public ResponseStructure<String> uploadProfileImage(
            @PathVariable Long userId,
            @RequestParam MultipartFile file)
            throws IOException {

        User user = userRepository.findById(userId)
                .orElseThrow();

        String uploadDir = "C:/JobPortalUploads/profiles/";

        Path uploadPath = Paths.get(uploadDir);

        if (!Files.exists(uploadPath)) {
            Files.createDirectories(uploadPath);
        }

        String fileName =
                userId + "_" + file.getOriginalFilename();

        Path filePath =
                uploadPath.resolve(fileName);

        file.transferTo(filePath.toFile());
        
        user.setProfileImage(fileName);

        userRepository.save(user);

        ResponseStructure<String> response =
                new ResponseStructure<>();

        response.setMessage("Profile image uploaded");
        response.setStatusCode(200);
        response.setData(fileName);

        return response;
    }
    
    @PostMapping("/upload-company-logo/{userId}")
    public ResponseStructure<String> uploadCompanyLogo(
            @PathVariable Long userId,
            @RequestParam MultipartFile file)
            throws IOException {

        User user = userRepository.findById(userId)
                .orElseThrow();

        String uploadDir =
                "C:/JobPortalUploads/companylogos/";

        Path uploadPath = Paths.get(uploadDir);

        if (!Files.exists(uploadPath)) {
            Files.createDirectories(uploadPath);
        }

        String fileName =
                userId + "_" + file.getOriginalFilename();

        Path filePath =
                uploadPath.resolve(fileName);

        file.transferTo(filePath.toFile());

        user.setCompanyLogo(fileName);

        userRepository.save(user);

        ResponseStructure<String> response =
                new ResponseStructure<>();

        response.setMessage("Company logo uploaded");
        response.setStatusCode(200);
        response.setData(fileName);

        return response;
    }
}