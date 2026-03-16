package shapebuilder;

import java.util.ArrayList;
import java.util.List;
public class Construction {
    private final List<Form> formes = new ArrayList<>();
    public void ajouterForme(Form forme) {
        if (forme == null) {
            throw new IllegalArgumentException("forme ne peut pas être null");
        }
        formes.add(forme);
    }
    public double calculerAireTotale() {
        double total = 0;
        for (Form f : formes) {
            total += f.calculerAire();
        }
        return total;
    }

    public double calculerPerimetreTotal() {
        double total = 0;
        for (Form f : formes) {
            total += f.calculerPerimetre();
        }
        return total;
    }
    public List<Form> getFormes() {
        return formes;
    }
}