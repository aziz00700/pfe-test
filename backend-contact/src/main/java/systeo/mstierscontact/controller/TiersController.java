package systeo.mstierscontact.controller;

import jakarta.validation.Valid;
import org.springframework.web.bind.annotation.*;
import systeo.mstierscontact.model.Tiers;
import systeo.mstierscontact.service.TiersService;

import java.util.List;

@RestController
@RequestMapping("/api/v1/tiers")
@CrossOrigin(origins = { "http://localhost:4200", "http://localhost:4201", "http://localhost:4202" })
public class TiersController {

    private final TiersService tiersService;

    public TiersController(TiersService tiersService) {
        this.tiersService = tiersService;
    }

    @GetMapping
    public List<Tiers> findAll() {
        return tiersService.findAll();
    }

    @GetMapping("/{id}")
    public Tiers findById(@PathVariable Long id) {
        return tiersService.findById(id);
    }

    @PostMapping
    public Tiers create(@Valid @RequestBody Tiers tiers) {
        return tiersService.create(tiers);
    }

    @PutMapping("/{id}")
    public Tiers update(@PathVariable Long id, @Valid @RequestBody Tiers tiers) {
        return tiersService.update(id, tiers);
    }

    @DeleteMapping("/{id}")
    public void delete(@PathVariable Long id) {
        tiersService.delete(id);
    }
}