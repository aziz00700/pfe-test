package systeo.mstierscontact.domain;

import com.fasterxml.jackson.annotation.JsonIgnoreProperties;
import jakarta.persistence.CascadeType;
import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.EnumType;
import jakarta.persistence.Enumerated;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.Id;
import jakarta.persistence.OneToMany;
import jakarta.persistence.Table;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Size;
import java.util.ArrayList;
import java.util.List;
import java.util.UUID;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

@Entity
@Table(name = "tiers")
@Getter
@Setter
@NoArgsConstructor
public class Tiers {

    @Id
    @GeneratedValue
    @Column(name = "id", nullable = false, updatable = false)
    private UUID id;

    @NotBlank(message = "Le code est obligatoire")
    @Size(max = 20)
    @Column(name = "code", length = 20, nullable = false, unique = true)
    private String code;

    @NotBlank(message = "Le nom de la société est obligatoire")
    @Column(name = "company_name", length = 255, nullable = false)
    private String companyName;

    @Enumerated(EnumType.STRING)
    @Column(name = "type", nullable = false)
    private TiersType type;

    @Enumerated(EnumType.STRING)
    @Column(name = "statut", nullable = false)
    private Statut statut;

    @Column(name = "legal_form", length = 50)
    private String legalForm;

    @OneToMany(mappedBy = "tiers", cascade = CascadeType.ALL, orphanRemoval = true)
    @JsonIgnoreProperties("tiers")
    private List<Contact> contacts = new ArrayList<>();

    @OneToMany(mappedBy = "tiers", cascade = CascadeType.ALL, orphanRemoval = true)
    @JsonIgnoreProperties("tiers")
    private List<Address> addresses = new ArrayList<>();
}

