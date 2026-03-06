import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { TiersService } from '../../services/tiers.service';
import { Tiers } from '../../models/tiers.model';
import { TiersType, TiersStatus } from '../../models/enums';

@Component({
  selector: 'app-tiers-form',
  templateUrl: './tiers-form.component.html',
  standalone: false,
})
export class TiersFormComponent implements OnInit {
  form!: FormGroup;
  isEditMode = false;
  tiersId?: string;

  tiersTypes = Object.values(TiersType);
  statuts = Object.values(TiersStatus);

  constructor(
    private fb: FormBuilder,
    private tiersService: TiersService,
    private route: ActivatedRoute,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.form = this.fb.group({
      code: ['', Validators.required],
      companyName: ['', Validators.required],
      type: [null, Validators.required],
      statut: [null, Validators.required],
    });

    this.tiersId = this.route.snapshot.paramMap.get('id') ?? undefined;
    if (this.tiersId) {
      this.isEditMode = true;
      this.tiersService.getTiersById(this.tiersId).subscribe((tiers: Tiers) => {
        this.form.patchValue({
          code: tiers.code,
          companyName: tiers.companyName,
          type: tiers.type,
          statut: tiers.statut,
        });
      });
    }
  }

  onSubmit(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    const payload: Tiers = {
      id: this.tiersId ?? '',
      ...this.form.value,
      contacts: [],
      addresses: [],
    };

    if (this.isEditMode && this.tiersId) {
      this.tiersService.updateTiers(this.tiersId, payload).subscribe(() => {
        this.router.navigate(['/tiers']);
      });
    } else {
      this.tiersService.createTiers(payload).subscribe(() => {
        this.router.navigate(['/tiers']);
      });
    }
  }
}
