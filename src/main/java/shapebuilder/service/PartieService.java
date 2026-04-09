package shapebuilder.service;

import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.web.server.ResponseStatusException;
import shapebuilder.Construction;
import shapebuilder.Partie;
import shapebuilder.repository.ConstructionRepository;
import shapebuilder.repository.PartieRepository;

import java.util.List;

/* Service métier pour gérer les parties sauvegardées */
@Service
public class PartieService {

    private final PartieRepository partieRepository;
    private final ConstructionRepository constructionRepository;

    public PartieService(PartieRepository partieRepository, ConstructionRepository constructionRepository) {
        this.partieRepository = partieRepository;
        this.constructionRepository = constructionRepository;
    }

    /* Retourne toutes les parties enregistrées */
    public List<Partie> getAll() {
        return partieRepository.findAll();
    }

    /* Sauvegarde une nouvelle partie dans la base de données */
    public Partie save(Partie partie) {
        if (partie == null) {
            throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "Partie invalide");
        }

        String nomSaisi = partie.getConstructionNom();
        if (nomSaisi != null && !nomSaisi.trim().isEmpty()) {
            partie.setConstructionNom(nomSaisi.trim());
        }

        if ((partie.getConstructionNom() == null || partie.getConstructionNom().isBlank())
                && partie.getConstructionId() != null) {
            Construction construction = constructionRepository.findById(partie.getConstructionId()).orElse(null);
            if (construction != null && construction.getNom() != null && !construction.getNom().isBlank()) {
                partie.setConstructionNom(construction.getNom().trim());
            }
        }

        return partieRepository.save(partie);
    }
}
