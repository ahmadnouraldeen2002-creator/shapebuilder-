package shapebuilder;

public class Carre  extends Form {
    private double cote;

    public Carre(double cote) {
        super("Carre");
        this.cote = cote;
    }
    public double getCote() {
        return cote;
    }
    public void setCote(double cote) {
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
