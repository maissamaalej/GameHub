package com.maissa.StageCloud.Controller;

import com.maissa.StageCloud.Model.Jeu;
import com.maissa.StageCloud.Service.RecommendationService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;

@RestController
@RequestMapping("/api/Rec")
@RequiredArgsConstructor
public class RecommendationController {

    private final RecommendationService recommendationService;

    @GetMapping("/recommend/{userId}")
    public ResponseEntity<List<Jeu>> getRecommendations(@PathVariable Integer userId) {
        List<Jeu> recs = recommendationService.getRecommendedGamesForUser(userId);
        return ResponseEntity.ok(recs);
    }

}
