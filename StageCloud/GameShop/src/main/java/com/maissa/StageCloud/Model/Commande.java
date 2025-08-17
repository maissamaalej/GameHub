package com.maissa.StageCloud.Model;

import com.fasterxml.jackson.annotation.JsonIgnore;
import com.fasterxml.jackson.annotation.JsonIgnoreProperties;
import jakarta.persistence.*;
import lombok.Getter;
import lombok.Setter;
import org.hibernate.annotations.ColumnDefault;

import java.time.LocalDate;
import java.time.LocalDateTime;
import java.util.Objects;

@JsonIgnoreProperties({"hibernateLazyInitializer", "handler"})
@Entity
@Table(name = "commande")
public class Commande {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    @Column(name = "id", nullable = false)
    private Integer id;

    @ManyToOne(fetch = FetchType.LAZY, optional = false)
    @JoinColumn(name = "id_user", nullable = false)
    @JsonIgnoreProperties({"hibernateLazyInitializer", "handler"})
    private User idUser;

    @Column(name = "date_commande", nullable = false)
    private LocalDateTime dateCommande;

    @Enumerated(EnumType.STRING)
    @Column(name = "etat_commande")
    private Etat etatCommande;

    @Column(name = "prixTotal")
    private Float prixTotal;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "id_panier")
    private Panier idPanier;

public Commande() {

}

    public Commande(Integer id, User idUser, LocalDateTime dateCommande, Etat etatCommande, Float prixTotal, Panier idPanier) {
        this.id = id;
        this.idUser = idUser;
        this.dateCommande = dateCommande;
        this.etatCommande = etatCommande;
        this.prixTotal = prixTotal;
        this.idPanier = idPanier;
    }

    public Commande(User idUser, LocalDateTime dateCommande, Etat etatCommande, Float prixTotal, Panier idPanier) {
        this.idUser = idUser;
        this.dateCommande = dateCommande;
        this.etatCommande = etatCommande;
        this.prixTotal = prixTotal;
        this.idPanier = idPanier;
    }

    public Integer getId() {
        return id;
    }

    public void setId(Integer id) {
        this.id = id;
    }

    public User getIdUser() {
        return idUser;
    }

    public void setIdUser(User idUser) {
        this.idUser = idUser;
    }

    public LocalDateTime getDateCommande() {
        return dateCommande;
    }

    public void setDateCommande(LocalDateTime dateCommande) {
        this.dateCommande = dateCommande;
    }

    public Etat getEtatCommande() {
        return etatCommande;
    }

    public void setEtatCommande(Etat etatCommande) {
        this.etatCommande = etatCommande;
    }

    public Float getPrixTotal() {
        return prixTotal;
    }

    public void setPrixTotal(Float prixTotal) {
        this.prixTotal = prixTotal;
    }

    public Panier getIdPanier() {
        return idPanier;
    }

    public void setIdPanier(Panier idPanier) {
        this.idPanier = idPanier;
    }

    @Override
    public String toString() {
        return "Commande{" +
                "id=" + id +
                ", idUser=" + idUser +
                ", dateCommande=" + dateCommande +
                ", etatCommande='" + etatCommande + '\'' +
                ", prixTotal=" + prixTotal +
                ", idPanier=" + idPanier +
                '}';
    }

    @Override
    public boolean equals(Object o) {
        if (!(o instanceof Commande commande)) return false;
        return Objects.equals(id, commande.id) && Objects.equals(idUser, commande.idUser) && Objects.equals(dateCommande, commande.dateCommande) && Objects.equals(etatCommande, commande.etatCommande) && Objects.equals(prixTotal, commande.prixTotal) && Objects.equals(idPanier, commande.idPanier);
    }

    @Override
    public int hashCode() {
        return Objects.hash(id, idUser, dateCommande, etatCommande, prixTotal, idPanier);
    }
}