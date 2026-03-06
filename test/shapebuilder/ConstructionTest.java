package shapebuilder;

import org.junit.jupiter.api.Test;

import static org.junit.jupiter.api.Assertions.*;

public class  ConstructionTest {

    @Test
    void givenEmptyConstruction_whenCalculerAireTotale_thenReturn0() {
        Construction construction = new Construction();

        double aireTotale = construction.calculerAireTotale();

        assertEquals(0.0, aireTotale, 0.0001);
    }

    @Test
    void givenEmptyConstruction_whenCalculerPerimetreTotal_thenReturn0() {
        Construction construction = new Construction();

        double perimetreTotal = construction.calculerPerimetreTotal();

        assertEquals(0.0, perimetreTotal, 0.0001);
    }

    @Test
    void givenOneRectangle_whenCalculerAireTotale_thenReturnRectangleAire() {
        Construction construction = new Construction();
        construction.ajouterForme(new Rectangle(3, 2)); // aire = 6

        double aireTotale = construction.calculerAireTotale();

        assertEquals(6.0, aireTotale, 0.0001);
    }

    @Test
    void givenTwoForms_whenCalculerAireTotale_thenReturnSumOfAires() {
        Construction construction = new Construction();
        construction.ajouterForme(new Rectangle(3, 2)); // aire = 6
        construction.ajouterForme(new Carre(2));        // aire = 4

        double aireTotale = construction.calculerAireTotale();

        assertEquals(10.0, aireTotale, 0.0001);
    }

    @Test
    void givenTwoForms_whenCalculerPerimetreTotal_thenReturnSumOfPerimetres() {
        Construction construction = new Construction();
        construction.ajouterForme(new Rectangle(3, 2)); // perimetre = 10
        construction.ajouterForme(new Carre(2));        // perimetre = 8

        double perimetreTotal = construction.calculerPerimetreTotal();

        assertEquals(18.0, perimetreTotal, 0.0001);
    }

    @Test
    void givenNullForm_whenAjouterForme_thenThrowException() {
        Construction construction = new Construction();

        assertThrows(IllegalArgumentException.class, () -> construction.ajouterForme(null));
    }
}