package shapebuilder;

public abstract class Form {
    private final String nom;

    protected Form(String nom) {
        this.nom = nom;
    }
    public String getNom() {
        return nom;
    }

    public abstract double calculerAire();
    public abstract double calculerPerimetre();

    @Override
    public String toString() {
        return String.format("%s | aire = %.2f | perimetre = %.2f",
                getNom(), calculerAire(), calculerPerimetre());
    }
}