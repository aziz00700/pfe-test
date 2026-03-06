package systeo.mstierscontact.service;

import java.util.UUID;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.stereotype.Service;
import systeo.mstierscontact.domain.Statut;
import systeo.mstierscontact.domain.Tiers;
import systeo.mstierscontact.domain.TiersType;
import systeo.mstierscontact.repository.TiersRepository;

@Service
@RequiredArgsConstructor
public class TiersService {

    private final TiersRepository tiersRepository;

    public Page<Tiers> getAllTiers(Pageable pageable, TiersType type, Statut statut) {
        if (type != null && statut != null) {
            return tiersRepository.findByTypeAndStatut(type, statut, pageable);
        } else if (type != null) {
            return tiersRepository.findByType(type, pageable);
        } else if (statut != null) {
            return tiersRepository.findByStatut(statut, pageable);
        }
        return tiersRepository.findAll(pageable);
    }

    public Tiers saveTiers(Tiers tiers) {
        return tiersRepository.save(tiers);
    }

    public Tiers updateTiers(UUID id, Tiers tiersDetails) {
        Tiers existing = tiersRepository.findById(id)
                .orElseThrow(() -> new IllegalArgumentException("Tiers not found with id: " + id));

        existing.setCompanyName(tiersDetails.getCompanyName());
        existing.setType(tiersDetails.getType());
        existing.setStatut(tiersDetails.getStatut());
        existing.setLegalForm(tiersDetails.getLegalForm());

        return tiersRepository.save(existing);
    }

    public void deleteTiers(UUID id) {
        if (!tiersRepository.existsById(id)) {
            throw new IllegalArgumentException("Tiers not found with id: " + id);
        }
        tiersRepository.deleteById(id);
    }
}

