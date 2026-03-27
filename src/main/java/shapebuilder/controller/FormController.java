package shapebuilder.controller;

import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.responses.ApiResponse;
import io.swagger.v3.oas.annotations.responses.ApiResponses;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import shapebuilder.Form;
import shapebuilder.service.FormService;
import org.springframework.web.bind.annotation.CrossOrigin;
import java.util.List;
@CrossOrigin(origins = "http://localhost:5173")
@RestController
@RequestMapping("/formes")
public class FormController {

    private final FormService formService;

    public FormController(FormService formService) {
        this.formService = formService;
    }

    @Operation(summary = "Afficher toutes les formes")
    @ApiResponses(value = {
            @ApiResponse(responseCode = "200", description = "Liste des formes récupérée avec succès")
    })
    @GetMapping
    public ResponseEntity<List<Form>> getAllFormes() {
        return ResponseEntity.ok(formService.getAll());
    }

    @Operation(summary = "Afficher une forme par index")
    @ApiResponses(value = {
            @ApiResponse(responseCode = "200", description = "Forme trouvée"),
            @ApiResponse(responseCode = "404", description = "Forme introuvable")
    })
    @GetMapping("/{id}")
    public ResponseEntity<Form> getFormeById(@PathVariable Long id) {
        return ResponseEntity.ok(formService.getById(id));
    }

    @Operation(summary = "Ajouter une nouvelle forme")
    @ApiResponses(value = {
            @ApiResponse(responseCode = "201", description = "Forme créée avec succès"),
            @ApiResponse(responseCode = "400", description = "Forme invalide")
    })
    @PostMapping
    public ResponseEntity<Form> addForme(@RequestBody Form forme) {
        Form created = formService.add(forme);
        return ResponseEntity.status(HttpStatus.CREATED).body(created);
    }

    @Operation(summary = "Modifier une forme existante")
    @ApiResponses(value = {
            @ApiResponse(responseCode = "200", description = "Forme mise à jour"),
            @ApiResponse(responseCode = "400", description = "Forme invalide"),
            @ApiResponse(responseCode = "404", description = "Forme introuvable")
    })
    @PutMapping("/{id}")
    public ResponseEntity<Form> updateForme(@PathVariable Long id, @RequestBody Form forme) {
        Form updatedForm = formService.update(id, forme);
        return ResponseEntity.ok(updatedForm);
    }

    @Operation(summary = "Supprimer une forme par index")
    @ApiResponses(value = {
            @ApiResponse(responseCode = "204", description = "Forme supprimée avec succès"),
            @ApiResponse(responseCode = "404", description = "Forme introuvable")
    })
    @DeleteMapping("/{id}")
public ResponseEntity<Void> deleteForme(@PathVariable Long id) {
    formService.delete(id);
    return ResponseEntity.noContent().build();
}
}