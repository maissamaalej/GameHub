package com.maissa.StageCloud.Service.Impl;


import com.maissa.StageCloud.Model.Jeu;
import com.maissa.StageCloud.Model.Lignepanier;
import com.maissa.StageCloud.Model.Panier;
import com.maissa.StageCloud.Model.User;
import com.maissa.StageCloud.Repository.JeuRepository;
import com.maissa.StageCloud.Repository.LignePanierRepository;
import com.maissa.StageCloud.Repository.PanierRepository;
import com.maissa.StageCloud.Repository.UserRepository;
import com.maissa.StageCloud.Service.PanierService;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

@Service
@RequiredArgsConstructor
public class PanierServiceImpl implements PanierService {


    private final PanierRepository panierRepository;
    private final LignePanierRepository lignePanierRepository;
    private final UserRepository userRepository;
    private final JeuRepository jeuRepository;

    public void ajouterAuPanier(Integer userId, Integer jeuId) {
        User user = userRepository.findById(userId)
                .orElseThrow(() -> new RuntimeException("Utilisateur introuvable"));

        Jeu jeu = jeuRepository.findById(jeuId)
                .orElseThrow(() -> new RuntimeException("Jeu introuvable"));

        Panier panier = panierRepository.findByIdUserAndEtat(user, "actif")
                .orElseGet(() -> {
                    Panier nouveau = new Panier();
                    nouveau.setIdUser(user);
                    nouveau.setEtat("actif");
                    return panierRepository.save(nouveau);
                });

        Lignepanier ligne = lignePanierRepository.findByIdPanierAndIdJeu(panier, jeu)
                .orElseGet(() -> {
                    Lignepanier l = new Lignepanier();
                    l.setIdPanier(panier);
                    l.setIdJeu(jeu);
                    l.setQuantite(0);
                    return l;
                });

        int nouvelleQuantite = ligne.getQuantite() + 1;

        // Vérification du stock avant d'ajouter
        if (nouvelleQuantite > jeu.getStock()) {
            throw new RuntimeException("Stock insuffisant pour le jeu : " + jeu.getTitre());
        }

        ligne.setQuantite(nouvelleQuantite);
        ligne.setPrixSoustotal(nouvelleQuantite * jeu.getPrix());
        lignePanierRepository.save(ligne);
    }
    public void resetPanierEtDecrementerStock(Integer userId) {
        User user = userRepository.findById(userId)
                .orElseThrow(() -> new RuntimeException("Utilisateur non trouvé"));

        Panier panier = panierRepository.findByIdUserAndEtat(user, "actif")
                .orElseThrow(() -> new RuntimeException("Aucun panier actif trouvé"));

        var lignes = lignePanierRepository.findByIdPanier(panier);

        for (Lignepanier ligne : lignes) {
            Jeu jeu = ligne.getIdJeu();
            int quantite = ligne.getQuantite();

            if (jeu.getStock() < quantite) {
                throw new RuntimeException("Stock insuffisant pour le jeu : " + jeu.getTitre());
            }

            jeu.setStock(jeu.getStock() - quantite);
            if (jeu.getStock() == 0) {
                jeu.setDisponibilite("Out Of Stock");
            } else {
                jeu.setDisponibilite("In Stock");
            }

            jeuRepository.save(jeu);
        }

        panier.setEtat("non actif");
        panierRepository.save(panier);

        Panier nouveau = new Panier(user, "actif");
        panierRepository.save(nouveau);
    }



}

