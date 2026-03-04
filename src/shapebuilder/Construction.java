package shapebuilder;

import java.util.ArrayList;
import java.util.List;

public class Construction {

    // Liste qui stocke toutes les formes ajoutées
    private final List<Form> formes = new ArrayList<>();

    // Ajoute une forme dans la liste
    public void ajouterForme(Form forme) {
        if (forme == null) {
            throw new IllegalArgumentException("forme ne peut pas être null");
        }
        formes.add(forme); // ajoute l'objet dans la liste
    }

    // Calcule la somme des aires de toutes les formes
    public double calculerAireTotale() {
        double total = 0; // variable qui accumule le résultat
        for (Form f : formes) { // boucle sur chaque forme de la liste
            total += f.calculerAire(); // appelle la bonne méthode selon le type réel (polymorphisme)
        }
        return total; // retourne la somme finale
    }

    // Calcule la somme des périmètres de toutes les formes
    public double calculerPerimetreTotal() {
        double total = 0; // variable qui accumule le résultat
        for (Form f : formes) { // boucle sur chaque forme de la liste
            total += f.calculerPerimetre(); // appelle la bonne méthode selon le type réel (polymorphisme)
        }
        return total; // retourne la somme finale
    }
}