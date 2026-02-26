package shapebuilder;

public class Main {

    public static void main(String[] args) {
        // Valeurs du MVP : Rectangle(3,2), Triangle(3,2), Carre(2), Cercle(1)
        Rectangle rectangle = new Rectangle(3, 2);
        Triangle triangle = new Triangle(3, 2);
        Carre carre = new Carre(2);
        Cercle cercle = new Cercle(1);

        System.out.println("Rectangle cree : largeur = " + rectangle.getLargeur() + ", hauteur = " + rectangle.getHauteur());
        System.out.println("Triangle cree : base = " + triangle.getBase() + ", hauteur = " + triangle.getHauteur());
        System.out.println("Carre cree : cote = " + carre.getCote());
        System.out.println("Cercle cree : rayon = " + cercle.getRayon());

        // Exemple de modification avec les setters (encapsulation)
        rectangle.setLargeur(4);
        rectangle.setHauteur(3);
        triangle.setBase(4);
        triangle.setHauteur(3);
        carre.setCote(3);
        cercle.setRayon(2);

        System.out.println("Rectangle modifie : largeur = " + rectangle.getLargeur() + ", hauteur = " + rectangle.getHauteur());
        System.out.println("Triangle modifie : base = " + triangle.getBase() + ", hauteur = " + triangle.getHauteur());
        System.out.println("Carre modifie : cote = " + carre.getCote());
        System.out.println("Cercle modifie : rayon = " + cercle.getRayon());
    }
}
