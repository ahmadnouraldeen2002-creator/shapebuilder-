package shapebuilder;
import jakarta.persistence.Entity;

@Entity
public class Triangle extends Form {
    private double coteA;
    private double coteB;
    private double coteC;

    public Triangle() {
        super("Triangle");
    }

    public Triangle(double coteA, double coteB, double coteC) {
        super("Triangle");
        if (coteA <= 0 || coteB <= 0 || coteC <= 0) {
            throw new IllegalArgumentException("Les cotes doivent etre > 0");
        }
        if (coteA + coteB <= coteC || coteA + coteC <= coteB || coteB + coteC <= coteA) {
            throw new IllegalArgumentException("Triangle invalide");
        }
        this.coteA = coteA;
        this.coteB = coteB;
        this.coteC = coteC;
    }
    public double getCoteA() {
        return coteA;
    }
    public double getCoteB() {
        return coteB;
    }
    public double getCoteC() {
        return coteC;
    }
    @Override
    public double calculerPerimetre() {
        return coteA + coteB + coteC;
    }
    @Override
    public double calculerAire() {
        double demiPerimetre = calculerPerimetre() / 2.0;
        return Math.sqrt(
                demiPerimetre * (demiPerimetre - coteA) * (demiPerimetre - coteB) * (demiPerimetre - coteC)
        );
    }
}