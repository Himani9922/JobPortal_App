package com.example.JobPortal_Application.exception;

import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.ExceptionHandler;
import org.springframework.web.bind.annotation.RestControllerAdvice;
import com.example.JobPortal_Application.response.ResponseStructure;

@RestControllerAdvice
public class GlobalExceptionHandler {
	    @ExceptionHandler(RuntimeException.class)
	    public ResponseEntity<ResponseStructure<String>> handleRuntimeException(RuntimeException ex) {

	        ResponseStructure<String> response = new ResponseStructure<>();
	        response.setStatusCode(400);
	        response.setMessage(ex.getMessage());
	        response.setData(null);

	        return ResponseEntity.badRequest().body(response);
	   }
}
