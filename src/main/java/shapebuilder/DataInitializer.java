package shapebuilder;

import org.springframework.boot.CommandLineRunner;
import org.springframework.stereotype.Component;
import shapebuilder.repository.ConstructionRepository;

@Component
public class DataInitializer implements CommandLineRunner {

    private final ConstructionRepository constructionRepository;

    public DataInitializer(ConstructionRepository constructionRepository) {
        this.constructionRepository = constructionRepository;
    }

    @Override
    public void run(String... args) {
        if (constructionRepository.count() == 0) {
            Construction constructionVide = new Construction();
            constructionVide.setNom("Construction vide");

            Construction constructionAvecFormes = new Construction();
            constructionAvecFormes.setNom("Construction exemple");
            constructionAvecFormes.ajouterForme(new Rectangle(3, 2));
            constructionAvecFormes.ajouterForme(new Carre(2));
            constructionAvecFormes.ajouterForme(new Cercle(1));
            constructionAvecFormes.ajouterForme(new Triangle(3, 4, 5));

            constructionRepository.save(constructionVide);
            constructionRepository.save(constructionAvecFormes);
        }
    }
}
