package com.maissa.StageCloud.Service.Impl;

import com.maissa.StageCloud.Model.*;
import com.maissa.StageCloud.Repository.*;
import com.maissa.StageCloud.Service.CommandeService;
import jakarta.transaction.Transactional;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;
import java.util.HashMap;
import java.util.List;
import java.util.Map;

@Service
@RequiredArgsConstructor
public class CommandeServiceImpl implements CommandeService {

    private final CommandeRepository commandeRepository;
    private final PanierRepository panierRepository;
    private final UserRepository userRepository;
    private final LignePanierRepository lignePanierRepository;


    public Commande ajouterCommande(Integer userId) {
        User user = userRepository.findById(userId)
                .orElseThrow(() -> new RuntimeException("Utilisateur introuvable"));

        Panier panierActif = panierRepository.findByIdUserAndEtat(user, "actif")
                .orElseThrow(() -> new RuntimeException("Aucun panier actif"));


        List<Lignepanier> lignes = lignePanierRepository.findByIdPanier(panierActif);

        for (Lignepanier ligne : lignes) {
            Jeu jeu = ligne.getIdJeu();
            int quantiteDemandee = ligne.getQuantite();
            if (jeu.getStock() < quantiteDemandee) {
                throw new RuntimeException("Stock insuffisant pour le jeu : " + jeu.getTitre());
            }
        }

        float prixTotal = lignes.stream()
                .map(lp -> lp.getIdJeu().getPrix() * lp.getQuantite())
                .reduce(0f, Float::sum);

        Commande commande = new Commande();
        commande.setIdUser(user);
        commande.setDateCommande(LocalDateTime.now());
        commande.setEtatCommande(Etat.EN_COURS);
        commande.setPrixTotal(prixTotal);
        commande.setIdPanier(panierActif);



        return commandeRepository.save(commande);
    }

    public Map<String, Object> getCommandeDetails(Integer commandeId) {
        Commande commande = commandeRepository.findById(commandeId)
                .orElseThrow(() -> new RuntimeException("Commande non trouvée"));

        User user = commande.getIdUser();

        List<Lignepanier> lignes = lignePanierRepository.findByIdPanier(commande.getIdPanier());

        Map<String, Object> details = new HashMap<>();
        details.put("commande", commande);
        details.put("user", user);
        details.put("lignes", lignes);

        return details;
    }


    @Transactional
    public Map<String, Object> getMostRecentCommandeDetailsByUser(User user) {
        Commande commande = commandeRepository.findTopByIdUserOrderByDateCommandeDesc(user)
                .orElseThrow(() -> new RuntimeException("Aucune commande trouvée"));

        Panier panier = commande.getIdPanier();
        List<Lignepanier> lignes = lignePanierRepository.findByIdPanier(panier);

        // On transforme les lignes pour inclure seulement les infos essentielles
        List<Map<String, Object>> lignesDto = lignes.stream().map(ligne -> {
            Map<String, Object> ligneMap = new HashMap<>();
            ligneMap.put("id", ligne.getId());
            ligneMap.put("quantite", ligne.getQuantite());

            Jeu jeu = ligne.getIdJeu();
            if (jeu != null) {
                Map<String, Object> jeuMap = new HashMap<>();
                jeuMap.put("id", jeu.getId());
                jeuMap.put("titre", jeu.getTitre());
                jeuMap.put("image", jeu.getImage());
                jeuMap.put("prix", jeu.getPrix());
                ligneMap.put("jeu", jeuMap);
            } else {
                ligneMap.put("jeu", null);
            }

            return ligneMap;
        }).toList();

        Map<String, Object> commandeMap = new HashMap<>();
        commandeMap.put("id", commande.getId());
        commandeMap.put("dateCommande", commande.getDateCommande());
        commandeMap.put("prixTotal", commande.getPrixTotal());
        commandeMap.put("etatCommande", commande.getEtatCommande());
        commandeMap.put("lignes", lignesDto);

        Map<String, Object> response = new HashMap<>();
        response.put("user", Map.of(
                "id", user.getId(),
                "nom", user.getNom(),
                "prenom", user.getPrenom(),
                "email", user.getEmail(),
                "phone",user.getTelephone(),
                "address",user.getAdresse()
        ));
        response.put("commande", commandeMap);

        return response;
    }

    public List<Commande> getAllCommandes() {
        return commandeRepository.findAll();
    }







}


