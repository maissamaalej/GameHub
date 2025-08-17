package com.maissa.StageCloud.Repository;


import com.maissa.StageCloud.Model.Panier;
import com.maissa.StageCloud.Model.User;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.Optional;
@Repository
public interface PanierRepository extends JpaRepository<Panier, Integer> {

    Optional<Panier> findByIdUserAndEtat(User idUser, String etat);

}
