package shapebuilder;
import com.fasterxml.jackson.annotation.JsonSubTypes;
import com.fasterxml.jackson.annotation.JsonTypeInfo;
@JsonTypeInfo(
        use = JsonTypeInfo.Id.NAME,
        include = JsonTypeInfo.As.PROPERTY,
        property = "type"
)
@JsonSubTypes({
        @JsonSubTypes.Type(value = Rectangle.class, name = "rectangle"),
        @JsonSubTypes.Type(value = Triangle.class, name = "triangle"),
        @JsonSubTypes.Type(value = Carre.class, name = "carre"),
        @JsonSubTypes.Type(value = Cercle.class, name = "cercle")
})
public abstract class Form {
    private final String nom;
    protected Form(String nom) {
        this.nom = nom;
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