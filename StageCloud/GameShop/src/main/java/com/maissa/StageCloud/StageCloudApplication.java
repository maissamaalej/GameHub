package com.maissa.StageCloud;

import com.maissa.StageCloud.Model.Role;
import com.maissa.StageCloud.Model.User;
import com.maissa.StageCloud.Repository.UserRepository;
import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.context.annotation.Bean;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
import org.springframework.web.client.RestTemplate;

@SpringBootApplication
public class StageCloudApplication {
	private UserRepository userRepository;

	public static void main(String[] args) {
		SpringApplication.run(StageCloudApplication.class, args);
	}


	@Bean
	public RestTemplate restTemplate() {
		return new RestTemplate();
	}

}
