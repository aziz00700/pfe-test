package systeo.mstierscontact.controller;

import io.swagger.v3.oas.annotations.tags.Tag;
import jakarta.validation.Valid;
import java.util.List;
import java.util.UUID;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;
import systeo.mstierscontact.domain.Address;
import systeo.mstierscontact.domain.Statut;
import systeo.mstierscontact.domain.Tiers;
import systeo.mstierscontact.domain.TiersType;
import systeo.mstierscontact.service.AddressService;
import systeo.mstierscontact.service.TiersService;

@RestController
@RequestMapping("/api/v1/tiers")
@RequiredArgsConstructor
@Tag(name = "Tiers Management")
public class TiersController {

    private final TiersService tiersService;
    private final AddressService addressService;

    @GetMapping
    public Page<Tiers> getAll(Pageable pageable,
                              @RequestParam(name = "type", required = false) TiersType type,
                              @RequestParam(name = "statut", required = false) Statut statut) {
        return tiersService.getAllTiers(pageable, type, statut);
    }

    @PostMapping
    public Tiers create(@Valid @RequestBody Tiers tiers) {
        return tiersService.saveTiers(tiers);
    }

    @PutMapping("/{id}")
    public Tiers update(@PathVariable UUID id, @Valid @RequestBody Tiers tiers) {
        return tiersService.updateTiers(id, tiers);
    }

    @DeleteMapping("/{id}")
    public void delete(@PathVariable UUID id) {
        tiersService.deleteTiers(id);
    }

    @PostMapping("/{id}/addresses")
    public Address addAddress(@PathVariable UUID id, @Valid @RequestBody Address address) {
        return addressService.addAddressToTiers(id, address);
    }

    @GetMapping("/{id}/addresses")
    public List<Address> getAddresses(@PathVariable UUID id) {
        return addressService.getAddressesForTiers(id);
    }

    @PutMapping("/addresses/{id}")
    public Address updateAddress(@PathVariable UUID id, @Valid @RequestBody Address address) {
        return addressService.updateAddress(id, address);
    }

    @DeleteMapping("/addresses/{id}")
    public void deleteAddress(@PathVariable UUID id) {
        addressService.deleteAddress(id);
    }
}

