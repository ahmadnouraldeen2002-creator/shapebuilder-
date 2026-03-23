package shapebuilder.service;

import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.web.server.ResponseStatusException;
import shapebuilder.Construction;
import shapebuilder.Form;
import shapebuilder.repository.ConstructionRepository;

import java.util.List;

@Service
public class ConstructionService {

    private final ConstructionRepository constructionRepository;

    public ConstructionService(ConstructionRepository constructionRepository) {
        this.constructionRepository = constructionRepository;
    }

    public List<Construction> getAll() {
        return constructionRepository.findAll();
    }

    public Construction addConstruction(Construction construction) {
        if (construction == null) {
            throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "Construction invalide");
        }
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
}