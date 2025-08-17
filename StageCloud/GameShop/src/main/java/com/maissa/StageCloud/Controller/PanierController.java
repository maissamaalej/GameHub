package com.maissa.StageCloud.Controller;

import com.maissa.StageCloud.Model.Lignepanier;
import com.maissa.StageCloud.Service.LignePanierService;
import com.maissa.StageCloud.Service.PanierService;
import com.maissa.StageCloud.dto.LignePanierDTO;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/panier")
@RequiredArgsConstructor
public class PanierController {
 private final PanierService panierService;
 private final LignePanierService lignePanierService;

    @PostMapping("/add")
    public ResponseEntity<?> ajouterAuPanier(@RequestParam Integer userId, @RequestParam Integer jeuId) {
        panierService.ajouterAuPanier(userId, jeuId);
        return ResponseEntity.ok("Jeu ajouté au panier !");
    }

    @GetMapping("/{userId}")
    public ResponseEntity<List<LignePanierDTO>> getPanierByUser(@PathVariable Integer userId) {
        List<LignePanierDTO> lignes = lignePanierService.getLignesPanierDTOByUserId(userId.intValue());
        return ResponseEntity.ok(lignes);
    }
    @PostMapping("/reset")
    public ResponseEntity<?> resetPanier(@RequestParam Integer userId) {
        panierService.resetPanierEtDecrementerStock(userId);
        return ResponseEntity.ok("Panier réinitialisé avec succès");
    }








}
