package com.maissa.StageCloud.Repository;

import com.maissa.StageCloud.Model.Jeu;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.stereotype.Repository;



@Repository
public interface JeuRepository extends JpaRepository<Jeu, Integer> {
    @Query("SELECT COUNT(j) FROM Jeu j")
    long countProducts();
}
