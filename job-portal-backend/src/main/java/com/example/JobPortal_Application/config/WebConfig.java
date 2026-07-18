package com.example.JobPortal_Application.config;

import org.springframework.context.annotation.Configuration;
import org.springframework.web.servlet.config.annotation.ResourceHandlerRegistry;
import org.springframework.web.servlet.config.annotation.WebMvcConfigurer;

@Configuration
public class WebConfig implements WebMvcConfigurer {

    @Override
    public void addResourceHandlers(
            ResourceHandlerRegistry registry) {

        registry.addResourceHandler("/resumes/**")
                .addResourceLocations(
                        "file:///C:/JobPortalUploads/resumes/");
        
        registry.addResourceHandler("/profiles/**")
        .addResourceLocations(
                "file:///C:/JobPortalUploads/profiles/");
        
        registry.addResourceHandler("/companylogos/**")
        .addResourceLocations(
            "file:///C:/JobPortalUploads/companylogos/");
    }
}