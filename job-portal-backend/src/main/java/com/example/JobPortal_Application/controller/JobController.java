package com.example.JobPortal_Application.controller;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import com.example.JobPortal_Application.entity.Job;
import com.example.JobPortal_Application.response.ResponseStructure;
import com.example.JobPortal_Application.service.JobService;

@RestController
@RequestMapping("/jobs")
@CrossOrigin(origins = "http://localhost:3000")
public class JobController {

    @Autowired
    private JobService jobService;

    // CREATE JOB
    @PostMapping("/create/{recruiterId}")
    public ResponseStructure<Job> createJob(
            @PathVariable Long recruiterId,
            @RequestBody Job job) {

        Job savedJob = jobService.createJob(recruiterId, job);

        ResponseStructure<Job> response = new ResponseStructure<>();
        response.setMessage("Job Created Successfully");
        response.setStatusCode(201);
        response.setData(savedJob);

        return response;
    }

    // GET ALL JOBS
    @GetMapping
    public ResponseStructure<List<Job>> getAllJobs() {

        List<Job> jobList = jobService.getAllJobs();

        ResponseStructure<List<Job>> response = new ResponseStructure<>();
        response.setMessage("Jobs fetched Successfully!");
        response.setStatusCode(200);
        response.setData(jobList);

        return response;
    }

    // GET JOB BY ID
    @GetMapping("/{jobId}")
    public ResponseStructure<Job> getJobById(@PathVariable Long jobId) {

        Job job = jobService.getJobById(jobId);

        ResponseStructure<Job> response = new ResponseStructure<>();
        response.setMessage("Job fetched Successfully");
        response.setStatusCode(200);
        response.setData(job);

        return response;
    }

    // GET JOBS BY RECRUITER
    @GetMapping("/recruiter/{recruiterId}")
    public ResponseStructure<List<Job>> getJobByRecruiter(
            @PathVariable Long recruiterId) {

        List<Job> jobs = jobService.getJobsByRecruiter(recruiterId);

        ResponseStructure<List<Job>> response = new ResponseStructure<>();
        response.setMessage("Recruiter Jobs Fetched");
        response.setStatusCode(200);
        response.setData(jobs);

        return response;
    }

    // DELETE JOB
    @DeleteMapping("/delete/{jobId}")
    public ResponseStructure<String> deleteJob(@PathVariable Long jobId) {

        String msg = jobService.deleteJob(jobId);

        ResponseStructure<String> response = new ResponseStructure<>();
        response.setMessage(msg);
        response.setStatusCode(200);
        response.setData(msg);

        return response;
    }

    // UPDATE JOB
    @PutMapping("/update/{jobId}")
    public ResponseStructure<Job> updateJob(
            @PathVariable Long jobId,
            @RequestBody Job job) {

        Job updatedJob = jobService.updateJob(jobId, job);

        ResponseStructure<Job> response = new ResponseStructure<>();
        response.setMessage("Job updated successfully");
        response.setStatusCode(200);
        response.setData(updatedJob);

        return response;
    }
}