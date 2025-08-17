package com.maissa.StageCloud.dto;

import lombok.Data;

@Data

public class SignUpRequest {

    private String Nom;
    private String Prenom;
    private String email;
    private String password;
    private Integer telephone;

}
