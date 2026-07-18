package com.example.JobPortal_Application.repository;

import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;

import com.example.JobPortal_Application.entity.Application;

public interface ApplicationRepo extends JpaRepository<Application, Long>{

	List<Application> findByCandidateUserId(Long userId);
	
	List<Application> findByJobJobId(Long jobId);
	
	long countByJobJobId(Long jobId);
	
	boolean existsByCandidateUserIdAndJobJobId(Long userId, Long jobId);
	
	void deleteByCandidateUserId(Long userId);
}
