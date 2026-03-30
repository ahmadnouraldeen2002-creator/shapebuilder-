package shapebuilder.service;

import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.web.server.ResponseStatusException;
import shapebuilder.Form;
import shapebuilder.repository.FormRepository;
import shapebuilder.Rectangle;
import shapebuilder.Carre;
import shapebuilder.Cercle;
import shapebuilder.Triangle;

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

    /* Met à jour une forme existante selon son type */
    public Form update(Long id, Form forme) {
        Form existingForm = formRepository.findById(id)
                .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "Forme introuvable"));

        try {
            if (existingForm instanceof Rectangle existingRectangle && forme instanceof Rectangle newRectangle) {
                existingRectangle.setLargeur(newRectangle.getLargeur());
                existingRectangle.setHauteur(newRectangle.getHauteur());
                return formRepository.save(existingRectangle);
            }

            if (existingForm instanceof Carre existingCarre && forme instanceof Carre newCarre) {
                existingCarre.setCote(newCarre.getCote());
                return formRepository.save(existingCarre);
            }

            if (existingForm instanceof Cercle existingCercle && forme instanceof Cercle newCercle) {
                existingCercle.setRayon(newCercle.getRayon());
                return formRepository.save(existingCercle);
            }

            if (existingForm instanceof Triangle existingTriangle && forme instanceof Triangle newTriangle) {
                existingTriangle.setCoteA(newTriangle.getCoteA());
                existingTriangle.setCoteB(newTriangle.getCoteB());
                existingTriangle.setCoteC(newTriangle.getCoteC());
                return formRepository.save(existingTriangle);
            }

            throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "Type de forme incompatible");
        } catch (IllegalArgumentException e) {
            throw new ResponseStatusException(HttpStatus.BAD_REQUEST, e.getMessage());
        } catch (Exception e) {
            throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "Erreur lors de la mise à jour");
        }
    }

    public void delete(Long id) {
        if (!formRepository.existsById(id)) {
            throw new ResponseStatusException(HttpStatus.NOT_FOUND, "Forme introuvable");
        }
        formRepository.deleteById(id);
    }
}