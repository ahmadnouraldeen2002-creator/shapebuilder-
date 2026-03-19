package shapebuilder.controller;

import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.responses.ApiResponse;
import io.swagger.v3.oas.annotations.responses.ApiResponses;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import shapebuilder.Form;
import shapebuilder.service.FormService;

import java.util.List;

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
    @GetMapping("/{index}")
    public ResponseEntity<Form> getFormeByIndex(@PathVariable int index) {
        return ResponseEntity.ok(formService.getByIndex(index));
    }

    @Operation(summary = "Ajouter une nouvelle forme")
    @ApiResponses(value = {
            @ApiResponse(responseCode = "201", description = "Forme créée avec succès"),
            @ApiResponse(responseCode = "400", description = "Forme invalide")
    })
    @PostMapping
    public ResponseEntity<Form> addForme(@RequestBody Form forme) {
        Form createdForm = formService.add(forme);
        return ResponseEntity.status(HttpStatus.CREATED).body(createdForm);
    }

    @Operation(summary = "Modifier une forme existante")
    @ApiResponses(value = {
            @ApiResponse(responseCode = "200", description = "Forme mise à jour"),
            @ApiResponse(responseCode = "400", description = "Forme invalide"),
            @ApiResponse(responseCode = "404", description = "Forme introuvable")
    })
    @PutMapping("/{index}")
    public ResponseEntity<Form> updateForme(@PathVariable int index, @RequestBody Form forme) {
        Form updatedForm = formService.update(index, forme);
        return ResponseEntity.ok(updatedForm);
    }

    @Operation(summary = "Supprimer une forme par index")
    @ApiResponses(value = {
            @ApiResponse(responseCode = "204", description = "Forme supprimée avec succès"),
            @ApiResponse(responseCode = "404", description = "Forme introuvable")
    })
    @DeleteMapping("/{index}")
    public ResponseEntity<Void> deleteForme(@PathVariable int index) {
        formService.delete(index);
        return ResponseEntity.noContent().build();
    }
}