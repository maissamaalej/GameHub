package com.maissa.StageCloud.Service;

import com.maissa.StageCloud.Model.Jeu;

import java.util.List;

public interface RecommendationService {
    List<Jeu> getRecommendedGamesForUser(Integer userId);
}
