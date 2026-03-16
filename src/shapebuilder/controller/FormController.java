package shapebuilder.controller;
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
    @GetMapping
    public List<Form> getAllFormes() {
        return formService.getAll();
    }
    @GetMapping("/{index}")
    public Form getFormeByIndex(@PathVariable int index) {
        return formService.getByIndex(index);
    }
    @PostMapping
    public void addForme(@RequestBody Form forme) {
        formService.add(forme);
    }
    @PutMapping("/{index}")
    public void updateForme(@PathVariable int index, @RequestBody Form forme) {
        formService.update(index, forme);
    }
    @DeleteMapping("/{index}")
    public void deleteForme(@PathVariable int index) {
        formService.delete(index);
    }
}
