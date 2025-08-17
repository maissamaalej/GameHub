package com.maissa.StageCloud.dto;

import lombok.Data;
import org.springframework.web.multipart.MultipartFile;

@Data

public class EditProfileRequest {
    private String nom;
    private String prenom;
    private String email;
    private String adresse;
    private String phone;
    private MultipartFile image;
}
