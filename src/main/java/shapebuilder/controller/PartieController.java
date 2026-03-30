package shapebuilder.controller;

import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.responses.ApiResponse;
import io.swagger.v3.oas.annotations.responses.ApiResponses;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import shapebuilder.Partie;
import shapebuilder.service.PartieService;

import java.util.List;

/* Contrôleur REST pour gérer les parties sauvegardées */
@CrossOrigin(origins = "http://localhost:5173")
@RestController
@RequestMapping("/parties")
public class PartieController {

    private final PartieService partieService;

    public PartieController(PartieService partieService) {
        this.partieService = partieService;
    }

    @Operation(summary = "Afficher toutes les parties")
    @ApiResponses(value = {
            @ApiResponse(responseCode = "200", description = "Liste des parties récupérée avec succès")
    })
    @GetMapping
    public ResponseEntity<List<Partie>> getAllParties() {
        return ResponseEntity.ok(partieService.getAll());
    }

    @Operation(summary = "Sauvegarder une nouvelle partie")
    @ApiResponses(value = {
            @ApiResponse(responseCode = "201", description = "Partie sauvegardée avec succès"),
            @ApiResponse(responseCode = "400", description = "Partie invalide")
    })
    @PostMapping
    public ResponseEntity<Partie> savePartie(@RequestBody Partie partie) {
        Partie savedPartie = partieService.save(partie);
        return ResponseEntity.status(HttpStatus.CREATED).body(savedPartie);
    }
}