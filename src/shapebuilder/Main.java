package shapebuilder;

public class Main {

    public static void main(String[] args) {

        Form[] formes = {
                new Rectangle(3, 2),
                new Triangle(3, 2),
                new Carre(2),
                new Cercle(1)
        };

        System.out.println("=== Liste des formes ===");

        for (Form f : formes) {
            System.out.println(
                    f.getNom()
                            + " | aire = " + f.calculerAire()
                            + " | perimetre = " + f.calculerPerimetre()
            );
        }
    }
}
