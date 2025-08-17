package com.maissa.StageCloud.Controller;


import com.maissa.StageCloud.Service.LignePanierService;
import com.maissa.StageCloud.dto.LignePanierDTO;
import com.maissa.StageCloud.dto.UpdateQuantityRequest;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/ligne-panier")
@RequiredArgsConstructor
public class LignePanierController {
    private final LignePanierService lignePanierService;

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteLignePanier(@PathVariable Integer id) {
        lignePanierService.deleteLignePanierById(id);
        return ResponseEntity.noContent().build();
    }
    @PutMapping("/{id}")
    public ResponseEntity<?> updateQuantity(
            @PathVariable Integer id,
            @RequestBody UpdateQuantityRequest request) {
        try {
            LignePanierDTO updatedLigne = lignePanierService.updateQuantity(id, request.getQuantite());
            return ResponseEntity.ok(updatedLigne);
        } catch (RuntimeException e) {
            return ResponseEntity.badRequest().body(e.getMessage());
        }
    }
}


