package com.maissa.StageCloud.Model;

import com.fasterxml.jackson.annotation.JsonIgnoreProperties;
import jakarta.persistence.*;
import lombok.Getter;
import lombok.Setter;
import org.hibernate.annotations.ColumnDefault;

import java.util.Objects;


@Entity
@JsonIgnoreProperties({"hibernateLazyInitializer", "handler"})
@Table(name = "panier")
public class Panier {
    @Id
    @Column(name = "id", nullable = false)
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Integer id;

    @ManyToOne(fetch = FetchType.LAZY, optional = false)
    @JoinColumn(name = "id_user", nullable = false)
    @JsonIgnoreProperties({"hibernateLazyInitializer", "handler"})

    private User idUser;

    @ColumnDefault("'non actif'")
    @Column(name = "etat")
    private String etat;
public Panier() {

}
public Panier(Integer id, User idUser, String etat) {
    this.id = id;
    this.idUser = idUser;
    this.etat = etat;
}

    public Panier(User idUser, String etat) {
        this.idUser = idUser;
        this.etat = etat;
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

    public String getEtat() {
        return etat;
    }

    public void setEtat(String etat) {
        this.etat = etat;
    }

    @Override
    public boolean equals(Object o) {
        if (!(o instanceof Panier panier)) return false;
        return Objects.equals(id, panier.id) && Objects.equals(idUser, panier.idUser) && Objects.equals(etat, panier.etat);
    }

    @Override
    public int hashCode() {
        return Objects.hash(id, idUser, etat);
    }

    @Override
    public String toString() {
        return "Panier{" +
                "id=" + id +
                ", idUser=" + idUser +
                ", etat='" + etat + '\'' +
                '}';
    }
}