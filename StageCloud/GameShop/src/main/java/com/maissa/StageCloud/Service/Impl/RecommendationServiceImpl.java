package com.maissa.StageCloud.Service.Impl;


import com.maissa.StageCloud.Model.Jeu;
import com.maissa.StageCloud.Repository.JeuRepository;
import com.maissa.StageCloud.Service.RecommendationService;
import org.springframework.http.HttpHeaders;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.stereotype.Service;
import org.springframework.web.client.RestTemplate;
import org.springframework.http.HttpEntity;
import java.util.ArrayList;
import java.util.Arrays;
import java.util.List;
import java.util.Map;

@Service
public class RecommendationServiceImpl implements RecommendationService {

    private final RestTemplate restTemplate;
    private final JeuRepository jeuRepository;

    public RecommendationServiceImpl(RestTemplate restTemplate, JeuRepository jeuRepository) {
        this.restTemplate = restTemplate;
        this.jeuRepository = jeuRepository;
    }
    @Override
    public List<Jeu> getRecommendedGamesForUser(Integer userId) {
        //String url = "http://localhost:5001/recommend"; // ⚠️ Docker: utiliser recommender:5001
        String url = "http://recommendation-service:5001/recommend";
        Map<String, Integer> requestBody = Map.of("user_id", userId);

        HttpHeaders headers = new HttpHeaders();
        headers.setContentType(MediaType.APPLICATION_JSON);

        HttpEntity<Map<String, Integer>> requestEntity = new HttpEntity<>(requestBody, headers);

        try {
            ResponseEntity<Integer[]> response = restTemplate.postForEntity(url, requestEntity, Integer[].class);

            if (response.getBody() != null) {
                List<Integer> gameIds = Arrays.asList(response.getBody());
                return jeuRepository.findAllById(gameIds);
            }
        } catch (Exception e) {
            System.err.println("❌ Erreur lors de l’appel au moteur de recommandation : " + e.getMessage());
        }

        return new ArrayList<>();
    }
}
