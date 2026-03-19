package shapebuilder.service;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.web.server.ResponseStatusException;
import shapebuilder.Form;
import java.util.ArrayList;
import java.util.List;

@Service
public class FormService {
    private final List<Form> formes = new ArrayList<>();
    public List<Form> getAll() {
        return formes;
    }
    public Form getByIndex(int index) {
        if (index < 0 || index >= formes.size()) {
            throw new ResponseStatusException(HttpStatus.NOT_FOUND, "Forme introuvable");
        }
        return formes.get(index);
    }
    public Form add(Form forme) {
        if (forme == null) {
            throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "Forme invalide");
        }
        formes.add(forme);
        return forme;
    }
    public Form update(int index, Form forme) {
        if (index < 0 || index >= formes.size()) {
            throw new ResponseStatusException(HttpStatus.NOT_FOUND, "Forme introuvable");
        }
        if (forme == null) {
            throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "Forme invalide");
        }
        formes.set(index, forme);
        return forme;
    }
    public void delete(int index) {
        if (index < 0 || index >= formes.size()) {
            throw new ResponseStatusException(HttpStatus.NOT_FOUND, "Forme introuvable");
        }
        formes.remove(index);
    }
}