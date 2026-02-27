package shapebuilder;

public class Main {

    public static void main(String[] args) {

        Form rectangle = new Rectangle(3, 2);
        Form triangle = new Triangle(3, 2);
        Form carre = new Carre(2);
        Form cercle = new Cercle(1);

        System.out.println("Rectangle: aire=" + rectangle.calculerAire() + ", perimetre=" + rectangle.calculerPerimetre());
        System.out.println("Triangle: aire=" + triangle.calculerAire() + ", perimetre=" + triangle.calculerPerimetre());
        System.out.println("Carre: aire=" + carre.calculerAire() + ", perimetre=" + carre.calculerPerimetre());
        System.out.println("Cercle: aire=" + cercle.calculerAire() + ", perimetre=" + cercle.calculerPerimetre());
    }
}