package com.maissa.StageCloud.Service.Impl;


import com.maissa.StageCloud.Model.Jeu;
import com.maissa.StageCloud.Repository.JeuRepository;
import com.maissa.StageCloud.Service.JeuService;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.io.File;
import java.util.List;
import java.util.Optional;
import java.util.UUID;

@Service
@RequiredArgsConstructor
public class JeuServiceImpl implements JeuService {

    private final JeuRepository jeuRepository;

    public List<Jeu> getAllJeux() {
        return jeuRepository.findAll();
    }

    public Jeu addJeu(Jeu jeu) {
        return jeuRepository.save(jeu);
    }

    public boolean deleteJeuById(Integer id) {
        if (jeuRepository.existsById(id)) {
            jeuRepository.deleteById(id);
            return true;
        }
        return false;
    }
    public long countAllProducts() {
        return jeuRepository.countProducts();
    }

    public Jeu getJeuById(Integer id) {
        return jeuRepository.findById(id).orElse(null);
    }

    public Jeu updateJeu(Integer id, Jeu jeuDetails) {
        return jeuRepository.findById(id).map(jeu -> {
            jeu.setTitre(jeuDetails.getTitre());
            jeu.setDescription(jeuDetails.getDescription());
            jeu.setPrix(jeuDetails.getPrix());
            jeu.setPlateforme(jeuDetails.getPlateforme());
            jeu.setGenre(jeuDetails.getGenre());
            jeu.setStock(jeuDetails.getStock());

            jeu.setDisponibilite(jeuDetails.getDisponibilite());
            jeu.setVideoUrl(jeuDetails.getVideoUrl());
            if (jeuDetails.getImage() != null && !jeuDetails.getImage().isEmpty()) {
                jeu.setImage(jeuDetails.getImage()); // Mise à jour du chemin image si nouveau
            }
            return jeuRepository.save(jeu);
        }).orElse(null);
    }




}
