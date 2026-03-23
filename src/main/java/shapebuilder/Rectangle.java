package shapebuilder;

import jakarta.persistence.Entity;

@Entity
public class Rectangle extends Form {
    private double largeur;
    private double hauteur;

    public Rectangle() {
        super("Rectangle");
    }
    public Rectangle(double largeur, double hauteur) {
        super("Rectangle");
        setLargeur(largeur);
        setHauteur(hauteur);
    }
    public double getLargeur() {
        return largeur;
    }
    public void setLargeur(double largeur) {
        if (largeur <= 0) {
            throw new IllegalArgumentException("largeur > 0");
        }
        this.largeur = largeur;
    }
    public double getHauteur() {
        return hauteur;
    }
    public void setHauteur(double hauteur) {
        if (hauteur <= 0) {
            throw new IllegalArgumentException("hauteur > 0");
        }
        this.hauteur = hauteur;
    }
    @Override
    public double calculerAire() {
        return largeur * hauteur;
    }
    @Override
    public double calculerPerimetre() {
        return 2 * (largeur + hauteur);
    }
}