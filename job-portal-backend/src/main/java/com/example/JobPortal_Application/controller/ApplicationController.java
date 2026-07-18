package com.example.JobPortal_Application.controller;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import com.example.JobPortal_Application.entity.Application;
import com.example.JobPortal_Application.response.ResponseStructure;
import com.example.JobPortal_Application.service.ApplicationService;

@RestController	
@RequestMapping("/applications")
public class ApplicationController {

    @Autowired
    private ApplicationService applicationService;

    //apply 
    @PostMapping("/apply/{userId}/{jobId}")
    public ResponseStructure<Application> apply(
            @PathVariable Long userId,
            @PathVariable Long jobId,
            @RequestBody Application application) {

        Application savedApp = applicationService.applyForJob(userId, jobId, application);

        ResponseStructure<Application> response = new ResponseStructure<>();
        response.setMessage("You applied successfully!");
        response.setStatusCode(200);
        response.setData(savedApp);

        return response;
    }

    // GET BY USER
    @GetMapping("/user/{userId}")
    public ResponseStructure<List<Application>> getByUser(@PathVariable Long userId) {

        List<Application> appList = applicationService.getApplicationByUser(userId);

        ResponseStructure<List<Application>> response = new ResponseStructure<>();
        response.setMessage("User applications fetched");
        response.setStatusCode(200);
        response.setData(appList);

        return response;
    }

    // ✅ GET BY JOB
    @GetMapping("/job/{jobId}")
    public ResponseStructure<List<Application>> getByJob(@PathVariable Long jobId) {

        List<Application> jobList = applicationService.getApplicationByJob(jobId);

        ResponseStructure<List<Application>> response = new ResponseStructure<>();
        response.setMessage("Job applications fetched");
        response.setStatusCode(200);
        response.setData(jobList);

        return response;
    }

    // ✅ UPDATE STATUS
    @PutMapping("/update/{applicationId}")
    public ResponseStructure<Application> updateStatus(
            @PathVariable Long applicationId,
            @RequestParam String status) {

        Application application = applicationService.updateApplictaionStatus(applicationId, status);

        ResponseStructure<Application> response = new ResponseStructure<>();
        response.setMessage("Application status updated");
        response.setStatusCode(200);
        response.setData(application);

        return response;
    }
}