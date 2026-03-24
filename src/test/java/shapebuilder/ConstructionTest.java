package shapebuilder;
import org.junit.jupiter.api.Test;
import static org.junit.jupiter.api.Assertions.*;

public class ConstructionTest {
    @Test
    void givenEmptyConstruction_whenCalculerAireTotale_thenReturn0() {
        Construction construction = new Construction();
        double aireTotale = construction.calculerAireTotale();
        assertEquals(0.0, aireTotale, 0.0);
    }
    @Test
    void givenEmptyConstruction_whenCalculerPerimetreTotal_thenReturn0() {
        Construction construction = new Construction();
        double perimetreTotal = construction.calculerPerimetreTotal();
        assertEquals(0.0, perimetreTotal, 0.0);
    }
    @Test
    void givenOneRectangle_whenCalculerAireTotale_thenReturnRectangleAire() {
        Construction construction = new Construction();
        construction.ajouterForme(new Rectangle(3, 2));
        double aireTotale = construction.calculerAireTotale();
        assertEquals(6.0, aireTotale, 0.0);
    }
    @Test
    void givenTwoForms_whenCalculerAireTotale_thenReturnSumOfAires() {
        Construction construction = new Construction();
        construction.ajouterForme(new Rectangle(3, 2));
        construction.ajouterForme(new Carre(2));
        double aireTotale = construction.calculerAireTotale();
        assertEquals(10.0, aireTotale, 0.0);
    }

    @Test
    void givenTwoForms_whenCalculerPerimetreTotal_thenReturnSumOfPerimetres() {
        Construction construction = new Construction();
        construction.ajouterForme(new Rectangle(3, 2));
        construction.ajouterForme(new Carre(2));
        double perimetreTotal = construction.calculerPerimetreTotal();
        assertEquals(18.0, perimetreTotal, 0.0);
    }
    @Test
    void givenNullForm_whenAjouterForme_thenThrowException() {
        Construction construction = new Construction();
        assertThrows(IllegalArgumentException.class, () -> construction.ajouterForme(null));
    }
    @Test
    void givenInvalidCarre_whenConstruct_thenThrowException() {
        assertThrows(IllegalArgumentException.class, () -> new Carre(-2));
    }
    @Test
    void givenInvalidCercle_whenConstruct_thenThrowException() {
        assertThrows(IllegalArgumentException.class, () -> new Cercle(0));
    }
    @Test
    void givenCercleRayon1_whenCalculerAire_thenPi() {
        assertEquals(Math.PI, new Cercle(1).calculerAire(), 1e-9);
    }
}
