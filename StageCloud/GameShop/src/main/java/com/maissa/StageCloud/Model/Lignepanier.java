package com.maissa.StageCloud.Model;

import com.fasterxml.jackson.annotation.JsonIgnoreProperties;
import jakarta.persistence.*;

import org.hibernate.annotations.ColumnDefault;

import java.util.Objects;


@Entity
@Table(name = "lignepanier")
public class Lignepanier {
    @Id
    @Column(name = "id", nullable = false)
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Integer id;

    @ManyToOne(fetch = FetchType.LAZY, optional = false)
    @JoinColumn(name = "id_panier", nullable = false)
    @JsonIgnoreProperties({"hibernateLazyInitializer", "handler"})

    private Panier idPanier;

    @ManyToOne(fetch = FetchType.LAZY, optional = false)
    @JoinColumn(name = "id_jeu", nullable = false)
    @JsonIgnoreProperties({"hibernateLazyInitializer", "handler"})

    private Jeu idJeu;

    @ColumnDefault("1")
    @Column(name = "quantite")
    private Integer quantite;

    @Column(name = "prix_sousTotal")
    private Float prixSoustotal;

    public Lignepanier() {

    }

    public Lignepanier(Integer id, Panier idPanier, Jeu idJeu, Integer quantite, Float prixSoustotal) {
        this.id = id;
        this.idPanier = idPanier;
        this.idJeu = idJeu;
        this.quantite = quantite;
        this.prixSoustotal = prixSoustotal;
    }

    public Lignepanier(Panier idPanier, Jeu idJeu, Integer quantite, Float prixSoustotal) {
        this.idPanier = idPanier;
        this.idJeu = idJeu;
        this.quantite = quantite;
        this.prixSoustotal = prixSoustotal;
    }

    public Integer getId() {
        return id;
    }

    public Panier getIdPanier() {
        return idPanier;
    }

    public Jeu getIdJeu() {
        return idJeu;
    }

    public Integer getQuantite() {
        return quantite;
    }

    public Float getPrixSoustotal() {
        return prixSoustotal;
    }

    public void setId(Integer id) {
        this.id = id;
    }

    public void setIdPanier(Panier idPanier) {
        this.idPanier = idPanier;
    }

    public void setIdJeu(Jeu idJeu) {
        this.idJeu = idJeu;
    }

    public void setQuantite(Integer quantite) {
        this.quantite = quantite;
    }

    public void setPrixSoustotal(Float prixSoustotal) {
        this.prixSoustotal = prixSoustotal;
    }

    @Override
    public String toString() {
        return "Lignepanier{" +
                "id=" + id +
                ", idPanier=" + idPanier +
                ", idJeu=" + idJeu +
                ", quantite=" + quantite +
                ", prixSoustotal=" + prixSoustotal +
                '}';
    }

    @Override
    public boolean equals(Object o) {
        if (!(o instanceof Lignepanier that)) return false;
        return Objects.equals(id, that.id) && Objects.equals(idPanier, that.idPanier) && Objects.equals(idJeu, that.idJeu) && Objects.equals(quantite, that.quantite) && Objects.equals(prixSoustotal, that.prixSoustotal);
    }

    @Override
    public int hashCode() {
        return Objects.hash(id, idPanier, idJeu, quantite, prixSoustotal);
    }
}