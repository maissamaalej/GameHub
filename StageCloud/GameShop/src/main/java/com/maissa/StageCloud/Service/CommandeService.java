package com.maissa.StageCloud.Service;

import com.maissa.StageCloud.Model.Commande;
import com.maissa.StageCloud.Model.User;

import java.util.List;
import java.util.Map;
import java.util.Optional;

public interface CommandeService {
    Commande ajouterCommande(Integer userId);

    Map<String, Object> getCommandeDetails(Integer commandeId);
    Map<String, Object> getMostRecentCommandeDetailsByUser(User user);
    List<Commande> getAllCommandes();

}

