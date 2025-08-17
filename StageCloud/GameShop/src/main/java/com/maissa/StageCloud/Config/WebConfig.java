package com.maissa.StageCloud.Config;

import org.springframework.context.annotation.Configuration;
import org.springframework.web.servlet.config.annotation.ResourceHandlerRegistry;
import org.springframework.web.servlet.config.annotation.WebMvcConfigurer;

@Configuration
public class WebConfig implements WebMvcConfigurer {
    @Override
    public void addResourceHandlers(ResourceHandlerRegistry registry) {
        registry.addResourceHandler("/uploads/**")
                .addResourceLocations(
                        "file:/app/uploads/",  // utilisé dans Docker
                        "file:" + System.getProperty("user.dir") + "/uploads/" // utilisé en local
                );
        registry.addResourceHandler("/assets/images/**")
                .addResourceLocations(
                        "file:/app/assets/images/",
                        "file:" + System.getProperty("user.dir") + "/assets/images/"
                );

//        registry.addResourceHandler("/assets/images/**")
//                .addResourceLocations("file:" + System.getProperty("user.dir") + "/assets/images/");
//        registry.addResourceHandler("/assets/uploads/**")
//                .addResourceLocations("file:src/main/resources/public/assets/uploads/");





    }

}