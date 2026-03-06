package systeo.mstierscontact.service;

import java.util.List;
import java.util.UUID;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import systeo.mstierscontact.domain.Address;
import systeo.mstierscontact.domain.Tiers;
import systeo.mstierscontact.repository.AddressRepository;
import systeo.mstierscontact.repository.TiersRepository;

@Service
@RequiredArgsConstructor
public class AddressService {

    private final TiersRepository tiersRepository;
    private final AddressRepository addressRepository;

    public Address addAddressToTiers(UUID tiersId, Address address) {
        Tiers tiers = tiersRepository.findById(tiersId)
                .orElseThrow(() -> new IllegalArgumentException("Tiers not found with id: " + tiersId));

        address.setTiers(tiers);
        return addressRepository.save(address);
    }

    public List<Address> getAddressesForTiers(UUID tiersId) {
        Tiers tiers = tiersRepository.findById(tiersId)
                .orElseThrow(() -> new IllegalArgumentException("Tiers not found with id: " + tiersId));
        return tiers.getAddresses();
    }

    public Address updateAddress(UUID id, Address addressDetails) {
        Address existing = addressRepository.findById(id)
                .orElseThrow(() -> new IllegalArgumentException("Address not found with id: " + id));

        existing.setStreet(addressDetails.getStreet());
        existing.setCity(addressDetails.getCity());
        existing.setZipCode(addressDetails.getZipCode());
        existing.setCountry(addressDetails.getCountry());
        existing.setAddressType(addressDetails.getAddressType());

        return addressRepository.save(existing);
    }

    public void deleteAddress(UUID id) {
        if (!addressRepository.existsById(id)) {
            throw new IllegalArgumentException("Address not found with id: " + id);
        }
        addressRepository.deleteById(id);
    }
}

