package com.example.JobPortal_Application.repository;

import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;
import com.example.JobPortal_Application.entity.Job;

public interface JobRepo extends JpaRepository<Job, Long> {
	List<Job> findByJobRecruiterUserId(Long recruiterId);
	
	void deleteByJobRecruiterUserId(Long recruiterId);
}
