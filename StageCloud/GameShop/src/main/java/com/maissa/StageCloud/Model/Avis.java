package com.maissa.StageCloud.Model;

import jakarta.persistence.*;


import java.time.LocalDate;
import java.util.Objects;


@Entity
@Table(name = "avis")
public class Avis {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    @Column(name = "id", nullable = false)
    private Integer id;

    @Lob
    @Column(name = "commentaire")
    private String commentaire;

    @ManyToOne(fetch = FetchType.LAZY, optional = false)
    @JoinColumn(name = "id_user", nullable = false)
    private User idUser;

    @Column(name = "date", nullable = false)
    private LocalDate date;

    public Avis() {
    }

    public Avis(Integer id, String commentaire, User idUser, LocalDate date) {
        this.id = id;
        this.commentaire = commentaire;
        this.idUser = idUser;
        this.date = date;
    }

    public Avis(String commentaire, User idUser, LocalDate date) {
        this.commentaire = commentaire;
        this.idUser = idUser;
        this.date = date;
    }

    public Integer getId() {
        return id;
    }

    public void setId(Integer id) {
        this.id = id;
    }

    public String getCommentaire() {
        return commentaire;
    }

    public void setCommentaire(String commentaire) {
        this.commentaire = commentaire;
    }

    public User getIdUser() {
        return idUser;
    }

    public void setIdUser(User idUser) {
        this.idUser = idUser;
    }

    public LocalDate getDate() {
        return date;
    }

    public void setDate(LocalDate date) {
        this.date = date;
    }

    @Override
    public boolean equals(Object o) {
        if (!(o instanceof Avis avis)) return false;
        return Objects.equals(id, avis.id) && Objects.equals(commentaire, avis.commentaire) && Objects.equals(idUser, avis.idUser) && Objects.equals(date, avis.date);
    }

    @Override
    public int hashCode() {
        return Objects.hash(id, commentaire, idUser, date);
    }

    @Override
    public String toString() {
        return "Avis{" +
                "id=" + id +
                ", commentaire='" + commentaire + '\'' +
                ", idUser=" + idUser +
                ", date=" + date +
                '}';
    }
}