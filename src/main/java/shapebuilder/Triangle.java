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
    /* Modifie le côté A */
    public void setCoteA(double coteA) {
        if (coteA <= 0) {
            throw new IllegalArgumentException("Le cote A doit etre > 0");
        }
        this.coteA = coteA;
        verifierTriangle();
    }

    /* Modifie le côté B */
    public void setCoteB(double coteB) {
        if (coteB <= 0) {
            throw new IllegalArgumentException("Le cote B doit etre > 0");
        }
        this.coteB = coteB;
        verifierTriangle();
    }

    /* Modifie le côté C */
    public void setCoteC(double coteC) {
        if (coteC <= 0) {
            throw new IllegalArgumentException("Le cote C doit etre > 0");
        }
        this.coteC = coteC;
        verifierTriangle();
    }

    /* Vérifie si les trois côtés forment un triangle valide */
    private void verifierTriangle() {
        if (coteA > 0 && coteB > 0 && coteC > 0) {
            if (coteA + coteB <= coteC || coteA + coteC <= coteB || coteB + coteC <= coteA) {
                throw new IllegalArgumentException("Triangle invalide");
            }
        }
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