package systeo.mstierscontact.controller;

import jakarta.validation.Valid;
import org.springframework.web.bind.annotation.*;
import systeo.mstierscontact.model.Contact;
import systeo.mstierscontact.service.ContactService;

import java.util.List;

@RestController
@RequestMapping("/api/v1/contacts")
@CrossOrigin(origins = { "http://localhost:4200", "http://localhost:4201", "http://localhost:4202" })
public class ContactController {

    private final ContactService contactService;

    public ContactController(ContactService contactService) {
        this.contactService = contactService;
    }

    @GetMapping
    public List<Contact> findAll() {
        return contactService.findAll();
    }

    @GetMapping("/{id}")
    public Contact findById(@PathVariable Long id) {
        return contactService.findById(id);
    }

    @GetMapping("/tiers/{tiersId}")
    public List<Contact> findByTiersId(@PathVariable Long tiersId) {
        return contactService.findByTiersId(tiersId);
    }

    @PostMapping
    public Contact create(@Valid @RequestBody Contact contact) {
        return contactService.create(contact);
    }

    @PutMapping("/{id}")
    public Contact update(@PathVariable Long id, @Valid @RequestBody Contact contact) {
        return contactService.update(id, contact);
    }

    @DeleteMapping("/{id}")
    public void delete(@PathVariable Long id) {
        contactService.delete(id);
    }
}