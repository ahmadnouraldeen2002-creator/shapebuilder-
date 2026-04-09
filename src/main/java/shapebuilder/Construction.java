package shapebuilder;

import jakarta.persistence.*;
import java.util.ArrayList;
import java.util.List;

@Entity
public class Construction {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private String nom;

    @OneToMany(cascade = CascadeType.ALL)
    private List<Form> formes = new ArrayList<>();

    public Construction() {
    }

    public Long getId() {
        return id;
    }

    public String getNom() {
        return nom;
    }

    public void setNom(String nom) {
        this.nom = nom;
    }

    public List<Form> getFormes() {
        return formes;
    }

    public void ajouterForme(Form forme) {
        if (forme == null) {
            throw new IllegalArgumentException("forme ne peut pas être null");
        }
        formes.add(forme);
    }
    /* Supprime une forme de la construction */
    public void supprimerForme(Long formeId) {
        formes.removeIf(forme -> forme.getId().equals(formeId));
    }

    public double calculerAireTotale() {
        double total = 0;
        for (Form f : formes) {
            total += f.calculerAire();
        }
        return total;
    }

    public double calculerPerimetreTotal() {
        double total = 0;
        for (Form f : formes) {
            total += f.calculerPerimetre();
        }
        return total;
    }
}
