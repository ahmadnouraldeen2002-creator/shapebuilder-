package shapebuilder;

import java.awt.*;

public class Cercle extends Form{

    private double rayon;
    public Cercle(double rayon) {
        super("Cercle");
        this.rayon = rayon;
    }
    public double getRayon() {
        return rayon;
    }
    public void setRayon(double rayon) {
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
