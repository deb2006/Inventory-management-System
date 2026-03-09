import { Component, Inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { MatDialogModule, MatDialogRef, MAT_DIALOG_DATA } from '@angular/material/dialog';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { Supplier } from '../../models/supplier.interface';

@Component({
  selector: 'app-supplier-form',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    MatDialogModule,
    MatFormFieldModule,
    MatInputModule,
    MatButtonModule
  ],
  template: `
    <h2 mat-dialog-title>{{ data ? 'Edit' : 'Add' }} Supplier</h2>
    <mat-dialog-content>
      <form #supplierForm="ngForm" class="supplier-form">
        <mat-form-field appearance="outline">
          <mat-label>Company Name</mat-label>
          <input matInput name="name" [(ngModel)]="supplier.name" required #name="ngModel">
          <mat-error *ngIf="name.invalid && name.touched">Company name is required</mat-error>
        </mat-form-field>

        <mat-form-field appearance="outline">
          <mat-label>Contact Person</mat-label>
          <input matInput name="contactPerson" [(ngModel)]="supplier.contactPerson" required #contact="ngModel">
          <mat-error *ngIf="contact.invalid && contact.touched">Contact person is required</mat-error>
        </mat-form-field>

        <div class="row">
          <mat-form-field appearance="outline">
            <mat-label>Email</mat-label>
            <input matInput type="email" name="email" [(ngModel)]="supplier.email" required email #email="ngModel">
            <mat-error *ngIf="email.invalid && email.touched">Valid email is required</mat-error>
          </mat-form-field>
          <mat-form-field appearance="outline">
            <mat-label>Phone</mat-label>
            <input matInput name="phone" [(ngModel)]="supplier.phone" required>
          </mat-form-field>
        </div>

        <mat-form-field appearance="outline">
          <mat-label>Address</mat-label>
          <textarea matInput name="address" [(ngModel)]="supplier.address"></textarea>
        </mat-form-field>

        <mat-form-field appearance="outline">
          <mat-label>Category</mat-label>
          <input matInput name="category" [(ngModel)]="supplier.category">
        </mat-form-field>
      </form>
    </mat-dialog-content>
    <mat-dialog-actions align="end">
      <button mat-button (click)="onCancel()">Cancel</button>
      <button mat-raised-button color="primary" [disabled]="supplierForm.invalid" (click)="onSubmit()">
        {{ data ? 'Update' : 'Save' }}
      </button>
    </mat-dialog-actions>
  `,
  styles: [`
    .supplier-form {
      display: flex;
      flex-direction: column;
      gap: 8px;
      padding-top: 10px;
    }
    .row {
      display: flex;
      gap: 16px;
    }
    .mat-mdc-form-field {
      width: 100%;
    }
  `]
})
export class SupplierFormComponent {
  supplier: Partial<Supplier> = {
    name: '',
    contactPerson: '',
    email: '',
    phone: '',
    address: '',
    category: ''
  };

  constructor(
    public dialogRef: MatDialogRef<SupplierFormComponent>,
    @Inject(MAT_DIALOG_DATA) public data: Supplier | null
  ) {
    if (this.data) {
      this.supplier = { ...this.data };
    }
  }

  onCancel(): void {
    this.dialogRef.close();
  }

  onSubmit(): void {
    this.dialogRef.close(this.supplier);
  }
}
