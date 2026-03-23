package shapebuilder;

import jakarta.persistence.*;
import com.fasterxml.jackson.annotation.JsonSubTypes;
import com.fasterxml.jackson.annotation.JsonTypeInfo;

@Entity
@Inheritance(strategy = InheritanceType.JOINED)
@JsonTypeInfo(
        use = JsonTypeInfo.Id.NAME,
        include = JsonTypeInfo.As.PROPERTY,
        property = "type"
)
@JsonSubTypes({
        @JsonSubTypes.Type(value = Rectangle.class, name = "rectangle"),
        @JsonSubTypes.Type(value = Cercle.class, name = "cercle"),
        @JsonSubTypes.Type(value = Triangle.class, name = "triangle"),
        @JsonSubTypes.Type(value = Carre.class, name = "carre")
})
public abstract class Form {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private final String nom;

    protected Form(String nom) {
        this.nom = nom;
    }

    protected Form() {
        this.nom = "";
    }

    public Long getId() {
        return id;
    }

    public String getNom() {
        return nom;
    }

    public abstract double calculerAire();
    public abstract double calculerPerimetre();

    @Override
    public String toString() {
        return String.format("%s | aire = %.2f | perimetre = %.2f",
                getNom(), calculerAire(), calculerPerimetre());
    }
}