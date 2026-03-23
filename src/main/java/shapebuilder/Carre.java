package shapebuilder;
import jakarta.persistence.Entity;

@Entity
public class Carre extends Form {
    private double cote;
    public Carre() {
        super("Carre");
    }
    public Carre(double cote) {
        super("Carre");
        setCote(cote);
    }
    public double getCote() {
        return cote;
    }
    public void setCote(double cote) {
        if (cote <= 0) {
            throw new IllegalArgumentException("cote > 0");
        }
        this.cote = cote;
    }
    @Override
    public double calculerAire() {
        return cote * cote;
    }
    @Override
    public double calculerPerimetre() {
        return 4 * cote;
    }
}