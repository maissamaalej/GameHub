package com.maissa.StageCloud.Controller;


import com.maissa.StageCloud.Model.Commande;
;
import com.maissa.StageCloud.Model.Lignepanier;
import com.maissa.StageCloud.Model.User;
import com.maissa.StageCloud.Repository.LignePanierRepository;
import com.maissa.StageCloud.Repository.UserRepository;
import com.maissa.StageCloud.Service.CommandeService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.web.bind.annotation.*;

import java.util.HashMap;
import java.util.List;
import java.util.Map;
import java.util.stream.Collectors;


@RestController
@RequestMapping("/api/commande")
@RequiredArgsConstructor
public class CommandeController {

    private final CommandeService commandeService;
    private final UserRepository userRepository;
    private final LignePanierRepository lignePanierRepository;

    @PostMapping("/add/{userId}")
    public ResponseEntity<Commande> ajouterCommande(@PathVariable Integer userId) {
        Commande commande = commandeService.ajouterCommande(userId);
        return ResponseEntity.ok(commande);
    }

    @GetMapping("/details/{commandeId}")
    public ResponseEntity<?> getCommandeDetails(@PathVariable Integer commandeId) {
        try {
            Map<String, Object> details = commandeService.getCommandeDetails(commandeId);
            return ResponseEntity.ok(details);
        } catch (RuntimeException e) {
            return ResponseEntity.status(404).body(e.getMessage());
        }
    }

    @GetMapping("/user")
    public ResponseEntity<?> getMostRecentCommandeDetailsByUser(@AuthenticationPrincipal UserDetails userDetails) {
        String email = userDetails.getUsername();
        User user = userRepository.findByEmail(email)
                .orElseThrow(() -> new RuntimeException("Utilisateur introuvable"));

        try {
            Map<String, Object> details = commandeService.getMostRecentCommandeDetailsByUser(user);
            return ResponseEntity.ok(details);
        } catch (RuntimeException e) {
            return ResponseEntity.status(404).body(e.getMessage());
        }
    }

    @GetMapping("/historique-commandes")
    public List<Map<String, Object>> getHistoriqueCommandes() {
        List<Lignepanier> lignes = lignePanierRepository.findAll();

        return lignes.stream().map(ligne -> {
            Map<String, Object> map = new HashMap<>();
            map.put("user_id", ligne.getIdPanier().getIdUser().getId());
            map.put("game_id", ligne.getIdJeu().getId());
            return map;
        }).collect(Collectors.toList());
    }
    @GetMapping("/list")
    public ResponseEntity<List<Commande>> getAllCommandes() {
        List<Commande> commandes = commandeService.getAllCommandes();
        return ResponseEntity.ok(commandes);
    }







}








