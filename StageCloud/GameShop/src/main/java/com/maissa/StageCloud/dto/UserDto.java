package com.maissa.StageCloud.dto;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@AllArgsConstructor
@NoArgsConstructor
public class UserDto {
    private Integer id;
    private String nom;
    private String prenom;
    private Integer telephone;
    private String email;
    private String image;
    private String adresse;
}
