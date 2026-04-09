package shapebuilder.service;

import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.web.server.ResponseStatusException;
import shapebuilder.Construction;
import shapebuilder.Form;
import shapebuilder.repository.ConstructionRepository;
import shapebuilder.repository.FormRepository;

import java.util.List;

@Service
public class ConstructionService {

    private final ConstructionRepository constructionRepository;
    private final FormRepository formRepository;

    public ConstructionService(ConstructionRepository constructionRepository, FormRepository formRepository) {
        this.constructionRepository = constructionRepository;
        this.formRepository = formRepository;
    }

    public List<Construction> getAll() {
        return constructionRepository.findAll();
    }

    public Construction addConstruction(Construction construction) {
        if (construction == null) {
            throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "Construction invalide");
        }

        String nom = construction.getNom();
        if (nom == null || nom.trim().isEmpty()) {
            throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "Nom de construction requis");
        }
        construction.setNom(nom.trim());
        return constructionRepository.save(construction);
    }

    public Construction getById(Long id) {
        return constructionRepository.findById(id)
                .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "Construction introuvable"));
    }

    public void addFormToConstruction(Long id, Form forme) {
        Construction construction = constructionRepository.findById(id)
                .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "Construction introuvable"));

        if (forme == null) {
            throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "Forme invalide");
        }

        construction.ajouterForme(forme);
        constructionRepository.save(construction);
    }

    public List<Form> getFormsOfConstruction(Long id) {
        Construction construction = constructionRepository.findById(id)
                .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "Construction introuvable"));

        return construction.getFormes();
    }
    /* Supprime une construction existante */
    public void deleteConstruction(Long id) {
        if (!constructionRepository.existsById(id)) {
            throw new ResponseStatusException(HttpStatus.NOT_FOUND, "Construction introuvable");
        }

        constructionRepository.deleteById(id);
    }
    /* Supprime une forme d'une construction puis de la base */
    public void deleteFormFromConstruction(Long constructionId, Long formeId) {
        Construction construction = constructionRepository.findById(constructionId)
                .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "Construction introuvable"));

        if (!formRepository.existsById(formeId)) {
            throw new ResponseStatusException(HttpStatus.NOT_FOUND, "Forme introuvable");
        }

        construction.supprimerForme(formeId);
        constructionRepository.save(construction);
        formRepository.deleteById(formeId);
    }
}
