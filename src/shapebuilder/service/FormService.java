package shapebuilder.service;
import org.springframework.stereotype.Service;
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
        return formes.get(index);
    }
    public void add(Form forme) {
        formes.add(forme);
    }
    public void update(int index, Form forme) {
        formes.set(index, forme);
    }
    public void delete(int index) {
        formes.remove(index);
    }
}