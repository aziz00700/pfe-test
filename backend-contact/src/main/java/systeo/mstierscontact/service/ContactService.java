package systeo.mstierscontact.service;

import java.util.UUID;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import systeo.mstierscontact.domain.Contact;
import systeo.mstierscontact.domain.Tiers;
import systeo.mstierscontact.repository.ContactRepository;
import systeo.mstierscontact.repository.TiersRepository;

@Service
@RequiredArgsConstructor
public class ContactService {

    private final TiersRepository tiersRepository;
    private final ContactRepository contactRepository;

    public Contact addContactToTiers(UUID tiersId, Contact contact) {
        Tiers tiers = tiersRepository.findById(tiersId)
                .orElseThrow(() -> new IllegalArgumentException("Tiers not found with id: " + tiersId));

        contact.setTiers(tiers);
        return contactRepository.save(contact);
    }

    public Contact updateContact(UUID id, Contact contactDetails) {
        Contact existing = contactRepository.findById(id)
                .orElseThrow(() -> new IllegalArgumentException("Contact not found with id: " + id));

        existing.setFirstName(contactDetails.getFirstName());
        existing.setLastName(contactDetails.getLastName());
        existing.setEmail(contactDetails.getEmail());
        existing.setPhone(contactDetails.getPhone());
        existing.setJobTitle(contactDetails.getJobTitle());

        return contactRepository.save(existing);
    }

    public void deleteContact(UUID id) {
        if (!contactRepository.existsById(id)) {
            throw new IllegalArgumentException("Contact not found with id: " + id);
        }
        contactRepository.deleteById(id);
    }
}

