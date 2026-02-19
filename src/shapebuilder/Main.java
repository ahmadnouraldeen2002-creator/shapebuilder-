package shapebuilder;

public class Main {

    public static void main(String[] args) {

        Rectangle rectangle = new Rectangle(5, 3);
        Triangle triangle = new Triangle(4, 2);
        Carre carre = new Carre(2);
        Cercle cercle = new Cercle(3);

        System.out.println("Rectangle créé avec largeur = " + rectangle.largeur + " et hauteur = " + rectangle.hauteur);
        System.out.println("Triangle créé avec base = " + triangle.base + " et hauteur = " + triangle.hauteur);
        System.out.println("Carré créé avec coté = " + carre.cote);
        System.out.println("Cercle créé avec rayon = " + cercle.rayon);
    }
}
