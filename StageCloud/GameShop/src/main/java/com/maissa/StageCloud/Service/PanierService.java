package com.maissa.StageCloud.Service;

public interface PanierService {

    void ajouterAuPanier(Integer userId, Integer jeuId);
    void resetPanierEtDecrementerStock(Integer userId) ;
}
