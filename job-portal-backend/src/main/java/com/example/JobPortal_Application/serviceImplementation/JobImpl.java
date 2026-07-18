package com.example.JobPortal_Application.serviceImplementation;

import java.time.LocalDateTime;
import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.example.JobPortal_Application.entity.Job;
import com.example.JobPortal_Application.entity.User;
import com.example.JobPortal_Application.repository.ApplicationRepo;
import com.example.JobPortal_Application.repository.JobRepo;
import com.example.JobPortal_Application.repository.UserRepo;
import com.example.JobPortal_Application.service.JobService;

@Service
public class JobImpl implements JobService {

    @Autowired
    private JobRepo jobRepo;

    @Autowired
    private UserRepo userRepo;

    @Autowired
    private ApplicationRepo applicationRepo;

    // CREATE JOB
    @Override
    public Job createJob(Long recruiterId, Job job) {

        User recruiter = userRepo.findById(recruiterId)
                .orElseThrow(() -> new RuntimeException("User not found"));

        if (!recruiter.getRole().trim().equalsIgnoreCase("RECRUITER")) {
            throw new RuntimeException("Only recruiters can post jobs!");
        }

        job.setJobRecruiter(recruiter);
        job.setCreatedAt(LocalDateTime.now());

        return jobRepo.save(job);
    }

    // GET ALL JOBS
    @Override
    public List<Job> getAllJobs() {
        return jobRepo.findAll();
    }

    // GET JOB BY ID
    @Override
    public Job getJobById(Long id) {
        return jobRepo.findById(id)
                .orElseThrow(() -> new RuntimeException("Job not found"));
    }

    // GET JOBS BY RECRUITER
    @Override
    public List<Job> getJobsByRecruiter(Long recruiterId) {
        return jobRepo.findByJobRecruiterUserId(recruiterId);
    }

    // DELETE JOB
    @Override
    public String deleteJob(Long jobId) {

        Job job = jobRepo.findById(jobId)
                .orElseThrow(() -> new RuntimeException("Job not found"));

        applicationRepo.deleteAll(
                applicationRepo.findByJobJobId(jobId)
        );

        jobRepo.delete(job);

        return "Job deleted successfully";
    }

    // UPDATE JOB
    @Override
    public Job updateJob(Long jobId, Job updatedJob) {

        Job existingJob = jobRepo.findById(jobId)
                .orElseThrow(() -> new RuntimeException("Job not found"));

        existingJob.setJobTitle(updatedJob.getJobTitle());
        existingJob.setJobDesc(updatedJob.getJobDesc());
        existingJob.setCompanyName(updatedJob.getCompanyName());
        existingJob.setJobLoc(updatedJob.getJobLoc());
        existingJob.setSalary(updatedJob.getSalary());

        return jobRepo.save(existingJob);
    }
}