package shapebuilder.controller;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.responses.ApiResponse;
import io.swagger.v3.oas.annotations.responses.ApiResponses;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import shapebuilder.Construction;
import shapebuilder.Form;
import shapebuilder.service.ConstructionService;
import java.util.List;
import org.springframework.web.bind.annotation.CrossOrigin;
@CrossOrigin(origins = "http://localhost:5173")
@RestController
@RequestMapping("/constructions")
public class ConstructionController {
    private final ConstructionService constructionService;
    public ConstructionController(ConstructionService constructionService) {
        this.constructionService = constructionService;
    }
    @Operation(summary = "Afficher toutes les constructions")
    @ApiResponses(value = {
            @ApiResponse(responseCode = "200", description = "Liste des constructions récupérée avec succès")
    })
    @GetMapping
    public ResponseEntity<List<Construction>> getAllConstructions() {
        return ResponseEntity.ok(constructionService.getAll());
    }
    @Operation(summary = "Créer une nouvelle construction")
    @ApiResponses(value = {
            @ApiResponse(responseCode = "201", description = "Construction créée avec succès"),
            @ApiResponse(responseCode = "400", description = "Construction invalide")
    })
    @PostMapping
    public ResponseEntity<Construction> addConstruction(@RequestBody Construction construction) {
        Construction createdConstruction = constructionService.addConstruction(construction);
        return ResponseEntity.status(HttpStatus.CREATED).body(createdConstruction);
    }
    @Operation(summary = "Ajouter une forme à une construction")
    @ApiResponses(value = {
            @ApiResponse(responseCode = "201", description = "Forme ajoutée à la construction"),
            @ApiResponse(responseCode = "400", description = "Forme invalide"),
            @ApiResponse(responseCode = "404", description = "Construction introuvable")
    })
    @PostMapping("/{id}/formes")
    public ResponseEntity<String> addFormToConstruction(@PathVariable Long id, @RequestBody Form forme) {
        constructionService.addFormToConstruction(id, forme);
        return ResponseEntity.status(HttpStatus.CREATED).body("Forme ajoutee a la construction");
    }
    @Operation(summary = "Afficher les formes d'une construction")
    @ApiResponses(value = {
            @ApiResponse(responseCode = "200", description = "Liste des formes récupérée avec succès"),
            @ApiResponse(responseCode = "404", description = "Construction introuvable")
    })
    @GetMapping("/{id}/formes")
    public ResponseEntity<List<Form>> getFormsOfConstruction(@PathVariable Long id) {
        return ResponseEntity.ok(constructionService.getFormsOfConstruction(id));
    }
    @Operation(summary = "Supprimer une forme d'une construction")
    @ApiResponses(value = {
            @ApiResponse(responseCode = "204", description = "Forme supprimée avec succès"),
            @ApiResponse(responseCode = "404", description = "Construction ou forme introuvable")
    })
    @DeleteMapping("/{constructionId}/formes/{formeId}")
    public ResponseEntity<Void> deleteFormFromConstruction(
            @PathVariable Long constructionId,
            @PathVariable Long formeId
    ) {
        constructionService.deleteFormFromConstruction(constructionId, formeId);
        return ResponseEntity.noContent().build();
    }

    @Operation(summary = "Supprimer une construction")
    @ApiResponses(value = {
            @ApiResponse(responseCode = "204", description = "Construction supprimée avec succès"),
            @ApiResponse(responseCode = "404", description = "Construction introuvable")
    })
    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteConstruction(@PathVariable Long id) {
        constructionService.deleteConstruction(id);
        return ResponseEntity.noContent().build();
    }
}