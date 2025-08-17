package com.maissa.StageCloud.dto;

import lombok.AllArgsConstructor;
import lombok.Data;

@Data
@AllArgsConstructor

public class LignePanierDTO {
    private Integer id;
    private String titreJeu;
    private Float prix;
    private Integer quantite;
    private Float prixSoustotal;
    private String image;

}
