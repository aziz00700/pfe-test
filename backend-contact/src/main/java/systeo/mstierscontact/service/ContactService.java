package systeo.mstierscontact.service;

import org.springframework.stereotype.Service;
import systeo.mstierscontact.model.Contact;
import systeo.mstierscontact.model.Tiers;
import systeo.mstierscontact.repository.ContactRepository;
import systeo.mstierscontact.repository.TiersRepository;

import java.util.List;

@Service
public class ContactService {

    private final ContactRepository contactRepository;
    private final TiersRepository tiersRepository;

    public ContactService(ContactRepository contactRepository, TiersRepository tiersRepository) {
        this.contactRepository = contactRepository;
        this.tiersRepository = tiersRepository;
    }

    public List<Contact> findAll() {
        return contactRepository.findAll();
    }

    public Contact findById(Long id) {
        return contactRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Contact introuvable avec l'id : " + id));
    }

    public List<Contact> findByTiersId(Long tiersId) {
        return contactRepository.findByTiersId(tiersId);
    }

    public Contact create(Contact contact) {
        Long tiersId = contact.getTiers().getId();
        Tiers tiers = tiersRepository.findById(tiersId)
                .orElseThrow(() -> new RuntimeException("Tiers introuvable avec l'id : " + tiersId));

        contact.setTiers(tiers);
        return contactRepository.save(contact);
    }

    public Contact update(Long id, Contact contact) {
        Contact existing = findById(id);
        existing.setFirstName(contact.getFirstName());
        existing.setLastName(contact.getLastName());
        existing.setEmail(contact.getEmail());
        existing.setMobilePhone(contact.getMobilePhone());
        existing.setWorkPhone(contact.getWorkPhone());
        existing.setJobTitle(contact.getJobTitle());
        existing.setStatut(contact.getStatut());

        if (contact.getTiers() != null && contact.getTiers().getId() != null) {
            Tiers tiers = tiersRepository.findById(contact.getTiers().getId())
                    .orElseThrow(() -> new RuntimeException("Tiers introuvable avec l'id : " + contact.getTiers().getId()));
            existing.setTiers(tiers);
        }

        return contactRepository.save(existing);
    }

    public void delete(Long id) {
        Contact existing = findById(id);
        contactRepository.delete(existing);
    }
}