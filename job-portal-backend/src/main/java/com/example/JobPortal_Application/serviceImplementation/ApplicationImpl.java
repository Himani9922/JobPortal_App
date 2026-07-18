package com.example.JobPortal_Application.serviceImplementation;

import java.time.LocalDateTime;
import java.util.List;

import javax.management.JMRuntimeException;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.example.JobPortal_Application.entity.Application;
import com.example.JobPortal_Application.entity.Job;
import com.example.JobPortal_Application.entity.User;
import com.example.JobPortal_Application.repository.ApplicationRepo;
import com.example.JobPortal_Application.repository.JobRepo;
import com.example.JobPortal_Application.repository.UserRepo;
import com.example.JobPortal_Application.service.ApplicationService;

@Service
public class ApplicationImpl implements ApplicationService{
	
	@Autowired
	private ApplicationRepo appRepo;
	
	@Autowired
	private UserRepo userRepo;

	@Autowired
	private JobRepo jobRepo;
	
	@Override
	public Application applyForJob(Long userId, Long jobId, Application application) {

	    //check duplicate
	    boolean alreadyApplied = appRepo.existsByCandidateUserIdAndJobJobId(userId, jobId);

	    if (alreadyApplied) {
	        throw new RuntimeException("Already applied for this job!");
	    }

	    User user = userRepo.findById(userId)
	        .orElseThrow(() -> new RuntimeException("User Not Found!"));

	    Job job = jobRepo.findById(jobId)
	        .orElseThrow(() -> new RuntimeException("Job Not Found!"));

	    application.setCandidate(user);
	    application.setJob(job);
	    application.setAppliedAt(java.time.LocalDateTime.now());
	    application.setStatus("APPLIED");

	    return appRepo.save(application);
	}
	
	//get application by userId 
	@Override
	public List<Application> getApplicationByUser(Long userId) {

	    return appRepo.findByCandidateUserId(userId);

	}
	
	//get application by Job
	@Override
	public List<Application> getApplicationByJob(Long jobId) {

	    return appRepo.findByJobJobId(jobId);

	}

	//update status
	@Override
	public Application updateApplictaionStatus(Long application, String status) {
		Application app =  appRepo.findById(application).orElseThrow(()-> new RuntimeException("Application Not found!"));
		
		app.setStatus(status);
		return appRepo.save(app);	
	}
}
