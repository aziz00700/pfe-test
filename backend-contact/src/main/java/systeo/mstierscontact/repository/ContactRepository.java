package systeo.mstierscontact.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import systeo.mstierscontact.model.Contact;

import java.util.List;

public interface ContactRepository extends JpaRepository<Contact, Long> {
    List<Contact> findByTiersId(Long tiersId);
}