package systeo.mstierscontact.repository;

import java.util.Optional;
import java.util.UUID;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import systeo.mstierscontact.domain.Statut;
import systeo.mstierscontact.domain.Tiers;
import systeo.mstierscontact.domain.TiersType;

public interface TiersRepository extends JpaRepository<Tiers, UUID> {

    Optional<Tiers> findByCode(String code);

    Page<Tiers> findByType(TiersType type, Pageable pageable);

    Page<Tiers> findByStatut(Statut statut, Pageable pageable);

    Page<Tiers> findByTypeAndStatut(TiersType type, Statut statut, Pageable pageable);
}

