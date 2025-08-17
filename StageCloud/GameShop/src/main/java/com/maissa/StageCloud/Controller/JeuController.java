package com.maissa.StageCloud.Controller;

import com.maissa.StageCloud.Model.Jeu;
import com.maissa.StageCloud.Repository.JeuRepository;
import com.maissa.StageCloud.Service.JeuService;
import com.maissa.StageCloud.Service.RecommendationService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;

import java.io.File;
import java.io.IOException;
import java.util.List;
import java.util.Optional;


@RestController
@RequestMapping("/api/jeux")
@RequiredArgsConstructor
@CrossOrigin(origins = "http://localhost:3000")
public class JeuController {

    private final JeuService jeuxService;
    private final String uploadDir = System.getProperty("user.dir") + "/assets/images/";

    @GetMapping
    public List<Jeu> getAllJeux() {
        return jeuxService.getAllJeux();
    }

    @PostMapping("/add")
    public Jeu addGame(
            @RequestPart("titre") String titre,
            @RequestPart("description") String description,
            @RequestPart("prix") String prix,
            @RequestPart("plateforme") String plateforme,
            @RequestPart("genre") String genre,
            @RequestPart("stock") String stock,
            @RequestPart("video_url") String videoUrl,
            @RequestPart(value = "image", required = false) MultipartFile imageFile
    ) throws IOException {
        Jeu jeu = new Jeu();
        jeu.setTitre(titre);
        jeu.setDescription(description);
        jeu.setPrix(Float.parseFloat(prix));
        jeu.setPlateforme(plateforme);
        jeu.setGenre(genre);
        jeu.setStock(Integer.parseInt(stock));

        jeu.setDisponibilite("In stock");
        if (videoUrl != null && videoUrl.contains("watch?v=")) {
            videoUrl = videoUrl.replace("watch?v=", "embed/");
        }
        jeu.setVideoUrl(videoUrl);

        if (imageFile != null && !imageFile.isEmpty()) {
            String originalFilename = imageFile.getOriginalFilename(); // garde le nom original
            File uploadPath = new File(uploadDir);
            if (!uploadPath.exists()) uploadPath.mkdirs();

            File dest = new File(uploadDir + originalFilename);
            imageFile.transferTo(dest);
            jeu.setImage("/assets/images/" + originalFilename);
        }
        return jeuxService.addJeu(jeu);
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<String> supprimerJeu(@PathVariable Integer id) {
        try {
            jeuxService.deleteJeuById(id);
            return ResponseEntity.ok("Jeu supprimé avec succès");
        } catch (RuntimeException e) {
            return ResponseEntity.status(HttpStatus.NOT_FOUND).body(e.getMessage());
        } catch (Exception e) {
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).body("Erreur lors de la suppression");
        }
    }
    @GetMapping("/count-jeux")
    public ResponseEntity<Long> countProducts() {
        long count = jeuxService.countAllProducts();
        return ResponseEntity.ok(count);
    }

    @GetMapping("/{id}")
    public ResponseEntity<Jeu> getJeuById(@PathVariable Integer id) {
        Jeu jeu = jeuxService.getJeuById(id);
        if (jeu != null) {
            return ResponseEntity.ok(jeu);
        } else {
            return ResponseEntity.notFound().build();
        }
    }

    @PutMapping("/update/{id}")
    public ResponseEntity<Jeu> updateJeu(
            @PathVariable Integer id,
            @RequestPart("titre") String titre,
            @RequestPart("description") String description,
            @RequestPart("prix") String prix,
            @RequestPart("plateforme") String plateforme,
            @RequestPart("genre") String genre,
            @RequestPart("stock") String stock,
            @RequestPart("video_url") String videoUrl,
            @RequestPart(value = "image", required = false) MultipartFile imageFile
    ) {
        try {
            Jeu jeuDetails = new Jeu();
            jeuDetails.setTitre(titre);
            jeuDetails.setDescription(description);
            jeuDetails.setPrix(Float.parseFloat(prix));
            jeuDetails.setPlateforme(plateforme);
            jeuDetails.setGenre(genre);
            jeuDetails.setStock(Integer.parseInt(stock));

            jeuDetails.setDisponibilite("In stock"); // par défaut

            if (videoUrl != null && videoUrl.contains("watch?v=")) {
                videoUrl = videoUrl.replace("watch?v=", "embed/");
            }
            jeuDetails.setVideoUrl(videoUrl);

            if (imageFile != null && !imageFile.isEmpty()) {
                String originalFilename = imageFile.getOriginalFilename();
                File uploadPath = new File(uploadDir);
                if (!uploadPath.exists()) uploadPath.mkdirs();

                File dest = new File(uploadDir + originalFilename);
                imageFile.transferTo(dest);
                jeuDetails.setImage("/assets/images/" + originalFilename);
            }

            Jeu updatedJeu = jeuxService.updateJeu(id, jeuDetails);
            return updatedJeu != null ? ResponseEntity.ok(updatedJeu) : ResponseEntity.notFound().build();

        } catch (Exception e) {
        e.printStackTrace();
        return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR)
                .body(null);
    }

}












}



