	package com.example.JobPortal_Application.service;
	
	import java.util.List;
	
	import com.example.JobPortal_Application.entity.Application;
	
	public interface ApplicationService {
		Application applyForJob(Long userId, Long jobId, Application application);
		
		List<Application> getApplicationByUser(Long userId);
		
		List<Application> getApplicationByJob(Long jobId);
		
		Application updateApplictaionStatus(Long application, String status);
	}
