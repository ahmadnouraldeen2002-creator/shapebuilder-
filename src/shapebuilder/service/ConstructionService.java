package shapebuilder.service;
import org.springframework.stereotype.Service;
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
    public void addConstruction(Construction construction) {
        constructions.add(construction);
    }
    public Construction getByIndex(int index) {
        return constructions.get(index);
    }
    public void addFormToConstruction(int index, Form forme) {
        constructions.get(index).ajouterForme(forme);
    }
    public List<Form> getFormsOfConstruction(int index) {
        return constructions.get(index).getFormes();
    }
}