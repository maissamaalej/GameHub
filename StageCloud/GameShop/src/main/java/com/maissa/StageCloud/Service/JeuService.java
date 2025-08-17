package com.maissa.StageCloud.Service;

import com.maissa.StageCloud.Model.Jeu;

import java.util.List;

public interface JeuService {
    List<Jeu> getAllJeux();

    Jeu addJeu(Jeu jeu);

    boolean deleteJeuById(Integer id);

    long countAllProducts();

    Jeu updateJeu(Integer id, Jeu jeuDetails);

    Jeu getJeuById(Integer id);
}
