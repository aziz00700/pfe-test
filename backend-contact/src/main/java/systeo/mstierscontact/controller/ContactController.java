package systeo.mstierscontact.controller;

import io.swagger.v3.oas.annotations.tags.Tag;
import jakarta.validation.Valid;
import java.util.List;
import java.util.UUID;
import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;
import systeo.mstierscontact.domain.Contact;
import systeo.mstierscontact.domain.Tiers;
import systeo.mstierscontact.repository.TiersRepository;
import systeo.mstierscontact.service.ContactService;

@RestController
@RequestMapping("/api/v1/tiers")
@RequiredArgsConstructor
@Tag(name = "Contact Management")
public class ContactController {

    private final ContactService contactService;
    private final TiersRepository tiersRepository;

    @PostMapping("/{tiersId}/contacts")
    public Contact createContactForTiers(@PathVariable UUID tiersId, @Valid @RequestBody Contact contact) {
        return contactService.addContactToTiers(tiersId, contact);
    }

    @GetMapping("/{tiersId}/contacts")
    public List<Contact> getContactsForTiers(@PathVariable UUID tiersId) {
        Tiers tiers = tiersRepository.findById(tiersId)
                .orElseThrow(() -> new IllegalArgumentException("Tiers not found with id: " + tiersId));
        return tiers.getContacts();
    }

    @PutMapping("/contacts/{id}")
    public Contact updateContact(@PathVariable UUID id, @Valid @RequestBody Contact contact) {
        return contactService.updateContact(id, contact);
    }

    @DeleteMapping("/contacts/{id}")
    public void deleteContact(@PathVariable UUID id) {
        contactService.deleteContact(id);
    }
}

