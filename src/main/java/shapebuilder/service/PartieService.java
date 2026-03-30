package shapebuilder.service;

import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.web.server.ResponseStatusException;
import shapebuilder.Partie;
import shapebuilder.repository.PartieRepository;

import java.util.List;

/* Service métier pour gérer les parties sauvegardées */
@Service
public class PartieService {

    private final PartieRepository partieRepository;

    public PartieService(PartieRepository partieRepository) {
        this.partieRepository = partieRepository;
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

        return partieRepository.save(partie);
    }
}