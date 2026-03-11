package systeo.mstierscontact.service;

import org.springframework.stereotype.Service;
import systeo.mstierscontact.model.Tiers;
import systeo.mstierscontact.repository.TiersRepository;

import java.util.List;

@Service
public class TiersService {

    private final TiersRepository tiersRepository;

    public TiersService(TiersRepository tiersRepository) {
        this.tiersRepository = tiersRepository;
    }

    public List<Tiers> findAll() {
        return tiersRepository.findAll();
    }

    public Tiers findById(Long id) {
        return tiersRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Tiers introuvable avec l'id : " + id));
    }

    public Tiers create(Tiers tiers) {
        return tiersRepository.save(tiers);
    }

    public Tiers update(Long id, Tiers tiers) {
        Tiers existing = findById(id);
        existing.setCode(tiers.getCode());
        existing.setRaisonSociale(tiers.getRaisonSociale());
        existing.setTypeTiers(tiers.getTypeTiers());
        existing.setStatut(tiers.getStatut());
        existing.setSiret(tiers.getSiret());
        return tiersRepository.save(existing);
    }

    public void delete(Long id) {
        Tiers existing = findById(id);
        tiersRepository.delete(existing);
    }
}