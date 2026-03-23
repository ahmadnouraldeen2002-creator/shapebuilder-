package shapebuilder;

public class Main {

    public static void main(String[] args) {
        Construction construction = new Construction();

        // Ajoute des formes (chaque new crée une instance)
        construction.ajouterForme(new Rectangle(3, 2));
        construction.ajouterForme(new Carre(2));
        construction.ajouterForme(new Cercle(1));
        construction.ajouterForme(new Triangle(3, 2, 4));

        System.out.println("Aire totale = " + construction.calculerAireTotale());

        System.out.println("Perimetre total = " + construction.calculerPerimetreTotal());
    }
}