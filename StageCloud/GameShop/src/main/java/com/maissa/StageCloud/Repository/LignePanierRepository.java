package com.maissa.StageCloud.Repository;


import com.maissa.StageCloud.Model.Jeu;
import com.maissa.StageCloud.Model.Lignepanier;
import com.maissa.StageCloud.Model.Panier;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

@Repository
public interface LignePanierRepository extends JpaRepository<Lignepanier, Integer> {
    Optional<Lignepanier> findByIdPanierAndIdJeu(Panier idPanier, Jeu idJeu);

    @Query("SELECT l FROM Lignepanier l WHERE l.idPanier.idUser.id = :userId AND l.idPanier.etat = 'actif'")
    List<Lignepanier> getLignesByUserIdAndPanierActif(@Param("userId") Integer userId);


    List<Lignepanier> findByIdPanier(Panier idPanier);
}
