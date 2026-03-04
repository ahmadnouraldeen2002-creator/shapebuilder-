package shapebuilder;

public class Main {

    public static void main(String[] args) {

        // Crée une "construction" (composition) qui contiendra plusieurs formes
        Construction construction = new Construction();

        // Ajoute des formes (chaque new crée une instance)
        construction.ajouterForme(new Rectangle(3, 2));
        construction.ajouterForme(new Carre(2));
        construction.ajouterForme(new Cercle(1));
        construction.ajouterForme(new Triangle(3, 2, 4));

        // Affiche la somme des aires calculée par la classe Construction
        System.out.println("Aire totale = " + construction.calculerAireTotale());

        // Affiche la somme des périmètres calculée par la classe Construction
        System.out.println("Perimetre total = " + construction.calculerPerimetreTotal());
    }
}