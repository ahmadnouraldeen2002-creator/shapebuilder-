package shapebuilder.service;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.web.server.ResponseStatusException;
import shapebuilder.Construction;
import shapebuilder.Form;
import java.util.ArrayList;
import java.util.List;

@Service
public class ConstructionService {
    private final List<Construction> constructions = new ArrayList<>();
    public List<Construction> getAll() {
        return constructions;
    }
    public Construction addConstruction(Construction construction) {
        if (construction == null) {
            throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "Construction invalide");
        }
        constructions.add(construction);
        return construction;
    }
    public Construction getByIndex(int index) {
        if (index < 0 || index >= constructions.size()) {
            throw new ResponseStatusException(HttpStatus.NOT_FOUND, "Construction introuvable");
        }
        return constructions.get(index);
    }
    public void addFormToConstruction(int index, Form forme) {
        if (index < 0 || index >= constructions.size()) {
            throw new ResponseStatusException(HttpStatus.NOT_FOUND, "Construction introuvable");
        }
        if (forme == null) {
            throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "Forme invalide");
        }
        constructions.get(index).ajouterForme(forme);
    }
    public List<Form> getFormsOfConstruction(int index) {
        if (index < 0 || index >= constructions.size()) {
            throw new ResponseStatusException(HttpStatus.NOT_FOUND, "Construction introuvable");
        }
        return constructions.get(index).getFormes();
    }
}