package systeo.mstierscontact.repository;

import java.util.UUID;
import org.springframework.data.jpa.repository.JpaRepository;
import systeo.mstierscontact.domain.Address;

public interface AddressRepository extends JpaRepository<Address, UUID> {
}

