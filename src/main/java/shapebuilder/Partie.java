package shapebuilder;

import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;

/* Représente le résultat final d'une partie */
@Entity
public class Partie {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private String datePartie;
    private String modele;
    private String niveau;
    private int scoreFinal;
    private boolean gagne;
    private int nombreFormes;
    private Long constructionId;
    private String constructionNom;

    public Partie() {
    }

    public Long getId() {
        return id;
    }

    public String getDatePartie() {
        return datePartie;
    }

    public void setDatePartie(String datePartie) {
        this.datePartie = datePartie;
    }

    public String getModele() {
        return modele;
    }

    public void setModele(String modele) {
        this.modele = modele;
    }

    public String getNiveau() {
        return niveau;
    }

    public void setNiveau(String niveau) {
        this.niveau = niveau;
    }

    public int getScoreFinal() {
        return scoreFinal;
    }

    public void setScoreFinal(int scoreFinal) {
        this.scoreFinal = scoreFinal;
    }

    public boolean isGagne() {
        return gagne;
    }

    public void setGagne(boolean gagne) {
        this.gagne = gagne;
    }

    public int getNombreFormes() {
        return nombreFormes;
    }

    public void setNombreFormes(int nombreFormes) {
        this.nombreFormes = nombreFormes;
    }

    public Long getConstructionId() {
        return constructionId;
    }

    public void setConstructionId(Long constructionId) {
        this.constructionId = constructionId;
    }

    public String getConstructionNom() {
        return constructionNom;
    }

    public void setConstructionNom(String constructionNom) {
        this.constructionNom = constructionNom;
    }
}
