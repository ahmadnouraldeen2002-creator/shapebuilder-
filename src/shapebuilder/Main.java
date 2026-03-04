package shapebuilder;

public class Main {

    public static void main(String[] args) {

        Form[] formes = {
                new Rectangle(3, 2),
                new Triangle(3, 2,4),
                new Carre(2),
                new Cercle(1)
        };
        for (Form f : formes) {
            System.out.println(f);
        }
    }
}
