import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { TableModule } from 'primeng/table';
import { ButtonModule } from 'primeng/button';
import { DialogModule } from 'primeng/dialog';
import { InputTextModule } from 'primeng/inputtext';
import { SelectModule } from 'primeng/select';
import { ToastModule } from 'primeng/toast';
import { ConfirmDialogModule } from 'primeng/confirmdialog';
import { MessageService, ConfirmationService } from 'primeng/api';
import { TiersService } from './services/tiers.service';
import { Tiers } from './models/tiers.model';
import { HttpClientModule } from '@angular/common/http';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    TableModule,
    ButtonModule,
    DialogModule,
    InputTextModule,
    SelectModule,
    ToastModule,
    ConfirmDialogModule,
    HttpClientModule,
  ],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class AppComponent implements OnInit {
  tiers: Tiers[] = [];
  selectedTiers: Tiers = {};
  displayDialog = false;
  isEditing = false;
  loading = false;

  typeOptions = [
    { label: 'Client', value: 'CLIENT' },
    { label: 'Fournisseur', value: 'FOURNISSEUR' },
    { label: 'Prospect', value: 'PROSPECT' },
    { label: 'Partenaire', value: 'PARTENAIRE' },
  ];

  statutOptions = [
    { label: 'Actif', value: 'ACTIF' },
    { label: 'Inactif', value: 'INACTIF' },
    { label: 'Suspendu', value: 'SUSPENDU' },
  ];

  constructor(
    private tiersService: TiersService,
    private messageService: MessageService,
    private confirmationService: ConfirmationService
  ) {}

  ngOnInit() {
    this.loadTiers();
  }

  loadTiers() {
    this.loading = true;
    this.tiersService.getAll().subscribe({
      next: (data) => {
        this.tiers = data;
        this.loading = false;
      },
      error: () => { this.loading = false; }
    });
  }

  openNew() {
    this.selectedTiers = {};
    this.isEditing = false;
    this.displayDialog = true;
  }

  openEdit(tiers: Tiers) {
    this.selectedTiers = { ...tiers };
    this.isEditing = true;
    this.displayDialog = true;
  }

  saveTiers() {
    if (!this.selectedTiers.code || !this.selectedTiers.raisonSociale || !this.selectedTiers.typeTiers || !this.selectedTiers.statut) {
      this.messageService.add({ severity: 'warn', summary: 'Attention', detail: 'Tous les champs obligatoires doivent être remplis.' });
      return;
    }
    if (this.isEditing && this.selectedTiers.id) {
      this.tiersService.update(this.selectedTiers.id, this.selectedTiers).subscribe({
        next: () => {
          this.messageService.add({ severity: 'success', summary: 'Succès', detail: 'Tiers mis à jour.' });
          this.displayDialog = false;
          this.loadTiers();
        },
        error: (err) => {
          this.messageService.add({ severity: 'error', summary: 'Erreur', detail: err?.error?.message || 'Erreur lors de la mise à jour.' });
        }
      });
    } else {
      this.tiersService.create(this.selectedTiers).subscribe({
        next: () => {
          this.messageService.add({ severity: 'success', summary: 'Succès', detail: 'Tiers créé avec succès.' });
          this.displayDialog = false;
          this.loadTiers();
        },
        error: (err) => {
          this.messageService.add({ severity: 'error', summary: 'Erreur', detail: err?.error?.message || 'Erreur lors de la création.' });
        }
      });
    }
  }

  confirmDelete(tiers: Tiers) {
    this.confirmationService.confirm({
      message: `Supprimer le tiers "${tiers.raisonSociale}" ?`,
      header: 'Confirmation',
      icon: 'pi pi-exclamation-triangle',
      accept: () => {
        this.tiersService.delete(tiers.id!).subscribe({
          next: () => {
            this.messageService.add({ severity: 'success', summary: 'Supprimé', detail: 'Tiers supprimé.' });
            this.loadTiers();
          },
          error: () => {
            this.messageService.add({ severity: 'error', summary: 'Erreur', detail: 'Impossible de supprimer ce tiers.' });
          }
        });
      }
    });
  }
}
