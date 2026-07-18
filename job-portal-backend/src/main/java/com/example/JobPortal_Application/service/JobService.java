package com.example.JobPortal_Application.service;

import java.util.List;

import com.example.JobPortal_Application.entity.Job;

public interface JobService {

    Job createJob(Long recruiterId, Job job);

    List<Job> getAllJobs();

    Job getJobById(Long id);

    List<Job> getJobsByRecruiter(Long recruiterId);

    String deleteJob(Long jobId);
    
    Job updateJob(Long jobId, Job job);
}