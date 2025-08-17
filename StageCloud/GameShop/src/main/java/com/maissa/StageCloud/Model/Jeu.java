package com.maissa.StageCloud.Model;

import jakarta.persistence.*;

import org.hibernate.annotations.ColumnDefault;

import java.util.Objects;



@Entity
@Table(name = "jeu")
public class Jeu {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    @Column(name = "id", nullable = false)
    private Integer id;

    @Column(name = "titre", nullable = false, length = 200)
    private String titre;

    @Lob
    @Column(name = "description", columnDefinition = "TEXT")
    private String description;

    @Column(name = "prix", nullable = false)
    private Float prix;

    @Column(name = "plateforme", length = 100)
    private String plateforme;

    @Column(name = "genre", length = 100)
    private String genre;

    @ColumnDefault("0")
    @Column(name = "stock")
    private Integer stock;

    @Column(name = "image")
    private String image;

    @ColumnDefault("'In stock'")
    @Column(name = "disponibilite")
    private String disponibilite;

    @Column(name = "videoUrl")
    private String videoUrl;



    public Jeu() {

    }
    public Jeu(Integer id, String titre, String description, Float prix, String plateforme, String genre, Integer stock, String image, String disponibilite, String videoUrl) {
        this.id = id;
        this.titre = titre;
        this.description = description;
        this.prix = prix;
        this.plateforme = plateforme;
        this.genre = genre;
        this.stock = stock;
        this.image = image;
        this.disponibilite = disponibilite;
        this.videoUrl = videoUrl;

    }



    public Jeu(String titre, String description, Float prix, String plateforme, String genre, Integer stock, String image, String disponibilite, String videoUrl) {
        this.titre = titre;
        this.description = description;
        this.prix = prix;
        this.plateforme = plateforme;
        this.genre = genre;
        this.stock = stock;
        this.image = image;

        this.disponibilite = disponibilite;
        this.videoUrl = videoUrl;

    }

    public Integer getId() {
        return id;
    }

    public void setId(Integer id) {
        this.id = id;
    }

    public String getTitre() {
        return titre;
    }

    public void setTitre(String titre) {
        this.titre = titre;
    }

    public String getDescription() {
        return description;
    }

    public void setDescription(String description) {
        this.description = description;
    }

    public Float getPrix() {
        return prix;
    }

    public void setPrix(Float prix) {
        this.prix = prix;
    }

    public String getPlateforme() {
        return plateforme;
    }

    public void setPlateforme(String plateforme) {
        this.plateforme = plateforme;
    }

    public String getGenre() {
        return genre;
    }

    public void setGenre(String genre) {
        this.genre = genre;
    }

    public Integer getStock() {
        return stock;
    }

    public void setStock(Integer stock) {
        this.stock = stock;
    }

    public String getImage() {
        return image;
    }

    public void setImage(String image) {
        this.image = image;
    }


    public String getDisponibilite() {
        return disponibilite;
    }

    public void setDisponibilite(String disponibilite) {
        this.disponibilite = disponibilite;
    }

    public String getVideoUrl() {
        return videoUrl;
    }

    public void setVideoUrl(String videoUrl) {
        this.videoUrl = videoUrl;
    }


    @Override
    public boolean equals(Object o) {
        if (!(o instanceof Jeu jeu)) return false;
        return Objects.equals(id, jeu.id) && Objects.equals(titre, jeu.titre) && Objects.equals(description, jeu.description) && Objects.equals(prix, jeu.prix) && Objects.equals(plateforme, jeu.plateforme) && Objects.equals(genre, jeu.genre) && Objects.equals(stock, jeu.stock) && Objects.equals(image, jeu.image)  && Objects.equals(disponibilite, jeu.disponibilite) && Objects.equals(videoUrl, jeu.videoUrl);
    }

    @Override
    public int hashCode() {
        return Objects.hash(id, titre, description, prix, plateforme, genre, stock, image, disponibilite, videoUrl);
    }

    @Override
    public String toString() {
        return "Jeu{" +
                "id=" + id +
                ", titre='" + titre + '\'' +
                ", description='" + description + '\'' +
                ", prix=" + prix +
                ", plateforme='" + plateforme + '\'' +
                ", genre='" + genre + '\'' +
                ", stock=" + stock +
                ", image='" + image + '\'' +
                ", disponibilite='" + disponibilite + '\'' +
                ", videoUrl='" + videoUrl + '\'' +

                '}';
    }
}