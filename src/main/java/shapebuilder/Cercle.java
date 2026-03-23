package shapebuilder;
import jakarta.persistence.Entity;

@Entity
public class Cercle extends Form {
    private double rayon;
    public Cercle() {
        super("Cercle");
    }
    public Cercle(double rayon) {
        super("Cercle");
        setRayon(rayon);
    }
    public double getRayon() {
        return rayon;
    }
    public void setRayon(double rayon) {
        if (rayon <= 0) {
            throw new IllegalArgumentException("rayon > 0");
        }
        this.rayon = rayon;
    }
    @Override
    public double calculerAire() {
        return Math.PI * rayon * rayon;
    }
    @Override
    public double calculerPerimetre() {
        return 2 * Math.PI * rayon;
    }
}