package shapebuilder;

public class Triangle extends Form {
    private double base;
    private double hauteur;

    public Triangle(double base, double hauteur) {
        super("Triangle");
        this.base = base;
        this.hauteur = hauteur;
    }
    public double getBase() {
        return base;
    }
    public void setBase(double base) {
        this.base = base;
    }
    public double getHauteur() {
        return hauteur;
    }
    public void setHauteur(double hauteur) {
        this.hauteur = hauteur;
    }
    @Override
    public double calculerAire() {
        return (base * hauteur) / 2;
    }
    @Override
    public double calculerPerimetre() {
        double hypotenuse = Math.sqrt(base * base + hauteur * hauteur);
        return base + hauteur + hypotenuse;
    }
}
