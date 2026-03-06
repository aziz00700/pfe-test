import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { Tiers } from '../../models/tiers.model';
import { TiersService, Page } from '../../services/tiers.service';

@Component({
  selector: 'app-tiers-list',
  templateUrl: './tiers-list.component.html',
  standalone: false,
})
export class TiersListComponent implements OnInit {
  tiers: Tiers[] = [];
  totalElements = 0;

  constructor(
    private tiersService: TiersService,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.tiersService.getTiers(0, 10).subscribe((page: Page<Tiers>) => {
      this.tiers = page.content;
      this.totalElements = page.totalElements;
    });
  }

  onEdit(tier: Tiers): void {
    this.router.navigate(['/tiers', 'edit', tier.id]);
  }

  onDelete(tier: Tiers): void {
    if (confirm('Supprimer ce tiers ?')) {
      this.tiersService.deleteTiers(tier.id).subscribe(() => {
        this.tiers = this.tiers.filter((t) => t.id !== tier.id);
        this.totalElements--;
      });
    }
  }
}
