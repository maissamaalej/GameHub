package com.maissa.StageCloud.Repository;


import com.maissa.StageCloud.Model.Commande;
import com.maissa.StageCloud.Model.User;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.Optional;

@Repository
public interface CommandeRepository extends JpaRepository<Commande, Integer> {

    Optional<Commande> findTopByIdUserOrderByDateCommandeDesc(User user);

}
