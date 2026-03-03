package shapebuilder;

public abstract class Form {

    protected String nom;

    public Form(String nom) {
        this.nom = nom;
    }

    public String getNom() {
        return nom;
    }

    public abstract double calculerAire();

    public abstract double calculerPerimetre();
}