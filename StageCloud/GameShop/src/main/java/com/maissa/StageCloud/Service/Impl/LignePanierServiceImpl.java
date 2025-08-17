package com.maissa.StageCloud.Service.Impl;


import com.maissa.StageCloud.Model.Jeu;
import com.maissa.StageCloud.Model.Lignepanier;
import com.maissa.StageCloud.Repository.LignePanierRepository;
import com.maissa.StageCloud.Repository.PanierRepository;
import com.maissa.StageCloud.Repository.UserRepository;
import com.maissa.StageCloud.Service.LignePanierService;
import com.maissa.StageCloud.dto.LignePanierDTO;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.List;

import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class LignePanierServiceImpl  implements LignePanierService {

    private final LignePanierRepository lignePanierRepository;
    private final PanierRepository panierRepository;
    private final UserRepository userRepository;

    public List<LignePanierDTO> getLignesPanierDTOByUserId(Integer userId) {
        List<Lignepanier> lignes = lignePanierRepository.getLignesByUserIdAndPanierActif(userId);
        return lignes.stream().map(ligne -> new LignePanierDTO(
                ligne.getId(),
                ligne.getIdJeu().getTitre(),
                ligne.getPrixSoustotal() / ligne.getQuantite(), // Calculate unit price
                ligne.getQuantite(),
                ligne.getPrixSoustotal(),
                ligne.getIdJeu().getImage()
        )).collect(Collectors.toList());
    }

    public void deleteLignePanierById(Integer id) {
        lignePanierRepository.deleteById(id);
    }

    public LignePanierDTO updateQuantity(Integer id, Integer newQuantity) {
        // 1. Récupérer la ligne du panier
        Lignepanier ligne = lignePanierRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Ligne panier non trouvée"));
        Jeu jeu = ligne.getIdJeu();
        if (newQuantity > jeu.getStock()) {
            throw new RuntimeException("Stock insuffisant pour le jeu : " + jeu.getTitre());
        }
        // 2. Mettre à jour la quantité
        ligne.setQuantite(newQuantity);

        // 3. Recalculer le sous-total
        float prixUnitaire = ligne.getIdJeu().getPrix(); // Récupérer le prix depuis l'objet Jeu associé
        ligne.setPrixSoustotal(prixUnitaire * newQuantity);

        // 4. Sauvegarder
        Lignepanier updatedLigne = lignePanierRepository.save(ligne);

        // 5. Convertir en DTO et retourner
        return convertToDTO(updatedLigne);
    }

    private LignePanierDTO convertToDTO(Lignepanier ligne) {
        return new LignePanierDTO(
                ligne.getId(),
                ligne.getIdJeu().getTitre(),
                ligne.getIdJeu().getPrix(),
                ligne.getQuantite(),
                ligne.getPrixSoustotal(),
                ligne.getIdJeu().getImage()
        );
    }



}
