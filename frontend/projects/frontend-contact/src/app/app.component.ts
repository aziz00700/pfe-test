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
import { ContactService } from './services/contact.service';
import { Contact } from './models/contact.model';
import { Tiers } from '../../../frontend-tiers/src/app/models/tiers.model';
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
  contacts: Contact[] = [];
  tiersList: Tiers[] = [];
  selectedContact: Contact = { tiers: {} };
  displayDialog = false;
  isEditing = false;
  loading = false;

  statutOptions = [
    { label: 'Actif', value: 'ACTIF' },
    { label: 'Inactif', value: 'INACTIF' },
    { label: 'En congé', value: 'CONGE' },
  ];

  constructor(
    private contactService: ContactService,
    private messageService: MessageService,
    private confirmationService: ConfirmationService
  ) {}

  ngOnInit() {
    this.loadContacts();
    this.loadTiers();
  }

  loadContacts() {
    this.loading = true;
    this.contactService.getAll().subscribe({
      next: (data) => {
        this.contacts = data;
        this.loading = false;
      },
      error: () => { this.loading = false; }
    });
  }

  loadTiers() {
    this.contactService.getTiers().subscribe(data => {
      this.tiersList = data;
    });
  }

  openNew() {
    this.selectedContact = { tiers: {} };
    this.isEditing = false;
    this.displayDialog = true;
  }

  openEdit(contact: Contact) {
    this.selectedContact = { ...contact, tiers: contact.tiers ? { ...contact.tiers } : {} };
    this.isEditing = true;
    this.displayDialog = true;
  }

  saveContact() {
    if (!this.selectedContact.firstName || !this.selectedContact.lastName || !this.selectedContact.email || !this.selectedContact.tiers?.id) {
      this.messageService.add({ severity: 'warn', summary: 'Attention', detail: 'Veuillez remplir les champs obligatoires (Prénom, Nom, Email, Tiers)' });
      return;
    }

    if (this.isEditing && this.selectedContact.id) {
      this.contactService.update(this.selectedContact.id, this.selectedContact).subscribe({
        next: () => {
          this.messageService.add({ severity: 'success', summary: 'Succès', detail: 'Contact mis à jour.' });
          this.displayDialog = false;
          this.loadContacts();
        },
        error: (err) => {
          this.messageService.add({ severity: 'error', summary: 'Erreur', detail: err?.error?.message || 'Erreur lors de la mise à jour.' });
        }
      });
    } else {
      this.contactService.create(this.selectedContact).subscribe({
        next: () => {
          this.messageService.add({ severity: 'success', summary: 'Succès', detail: 'Contact créé avec succès.' });
          this.displayDialog = false;
          this.loadContacts();
        },
        error: (err) => {
          this.messageService.add({ severity: 'error', summary: 'Erreur', detail: err?.error?.message || 'Erreur lors de la création.' });
        }
      });
    }
  }

  confirmDelete(contact: Contact) {
    this.confirmationService.confirm({
      message: `Supprimer le contact "${contact.firstName} ${contact.lastName}" ?`,
      header: 'Confirmation',
      icon: 'pi pi-exclamation-triangle',
      accept: () => {
        this.contactService.delete(contact.id!).subscribe({
          next: () => {
            this.messageService.add({ severity: 'success', summary: 'Supprimé', detail: 'Contact supprimé.' });
            this.loadContacts();
          },
          error: () => {
            this.messageService.add({ severity: 'error', summary: 'Erreur', detail: 'Impossible de supprimer ce contact.' });
          }
        });
      }
    });
  }
}
