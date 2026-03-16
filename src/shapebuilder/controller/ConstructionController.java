package shapebuilder.controller;
import org.springframework.web.bind.annotation.*;
import shapebuilder.Construction;
import shapebuilder.Form;
import shapebuilder.service.ConstructionService;
import java.util.List;
@RestController
@RequestMapping("/constructions")
public class ConstructionController {
    private final ConstructionService constructionService;
    public ConstructionController(ConstructionService constructionService) {
        this.constructionService = constructionService;
    }
    @GetMapping
    public List<Construction> getAllConstructions() {
        return constructionService.getAll();
    }
    @PostMapping
    public void addConstruction(@RequestBody Construction construction) {
        constructionService.addConstruction(construction);
    }
    @PostMapping("/{index}/formes")
    public void addFormToConstruction(@PathVariable int index, @RequestBody Form forme) {
        constructionService.addFormToConstruction(index, forme);
    }
    @GetMapping("/{index}/formes")
    public List<Form> getFormsOfConstruction(@PathVariable int index) {
        return constructionService.getFormsOfConstruction(index);
    }
}