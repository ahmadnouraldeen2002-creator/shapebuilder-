package shapebuilder.service;

import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.web.server.ResponseStatusException;
import shapebuilder.Form;
import shapebuilder.repository.FormRepository;

import java.util.List;

@Service
public class FormService {

    private final FormRepository formRepository;

    public FormService(FormRepository formRepository) {
        this.formRepository = formRepository;
    }

    public List<Form> getAll() {
        return formRepository.findAll();
    }

    public Form getById(Long id) {
        return formRepository.findById(id)
                .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "Forme introuvable"));
    }

    public Form add(Form forme) {
        if (forme == null) {
            throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "Forme invalide");
        }
        return formRepository.save(forme);
    }

    public Form update(Long id, Form forme) {
        if (!formRepository.existsById(id)) {
            throw new ResponseStatusException(HttpStatus.NOT_FOUND, "Forme introuvable");
        }
        return formRepository.save(forme);
    }

    public void delete(Long id) {
        if (!formRepository.existsById(id)) {
            throw new ResponseStatusException(HttpStatus.NOT_FOUND, "Forme introuvable");
        }
        formRepository.deleteById(id);
    }
}