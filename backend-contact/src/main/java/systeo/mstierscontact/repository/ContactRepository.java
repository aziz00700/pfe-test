package systeo.mstierscontact.repository;

import java.util.UUID;
import org.springframework.data.jpa.repository.JpaRepository;
import systeo.mstierscontact.domain.Contact;

public interface ContactRepository extends JpaRepository<Contact, UUID> {
}

