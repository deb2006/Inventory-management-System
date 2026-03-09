import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatDividerModule } from '@angular/material/divider';
import { ProductService } from '../../services/product.service';
import { Product } from '../../models/product.interface';

@Component({
  selector: 'app-product-detail',
  standalone: true,
  imports: [CommonModule, MatCardModule, MatButtonModule, MatIconModule, MatDividerModule, RouterLink],
  template: `
    <div class="detail-container" *ngIf="product">
      <div class="header">
        <button mat-icon-button routerLink="/products">
          <mat-icon>arrow_back</mat-icon>
        </button>
        <h1 class="mat-h1">Product Details: {{ product.name }}</h1>
      </div>

      <mat-card class="detail-card">
        <mat-card-header>
          <div mat-card-avatar class="product-icon">
            <mat-icon>inventory_2</mat-icon>
          </div>
          <mat-card-title>{{ product.name }}</mat-card-title>
          <mat-card-subtitle>{{ product.category }}</mat-card-subtitle>
        </mat-card-header>
        
        <mat-card-content>
          <div class="detail-grid">
            <div class="detail-item">
              <span class="label">Price:</span>
              <span class="value">{{ product.price | currency }}</span>
            </div>
            <div class="detail-item">
              <span class="label">Quantity in Stock:</span>
              <span class="value" [class.warn]="product.quantity <= product.reorderLevel">
                {{ product.quantity }}
              </span>
            </div>
            <div class="detail-item">
              <span class="label">Reorder Level:</span>
              <span class="value">{{ product.reorderLevel }}</span>
            </div>
            <div class="detail-item">
              <span class="label">Last Updated:</span>
              <span class="value">{{ product.lastUpdated | date:'medium' }}</span>
            </div>
          </div>

          <mat-divider></mat-divider>

          <div class="description">
            <h3>Description</h3>
            <p>{{ product.description || 'No description available.' }}</p>
          </div>
        </mat-card-content>

        <mat-card-actions align="end">
          <button mat-raised-button color="primary">Update Stock</button>
          <button mat-button color="warn">Mark Defective</button>
        </mat-card-actions>
      </mat-card>
    </div>
    
    <div class="loading" *ngIf="!product">
      <p>Loading product details...</p>
    </div>
  `,
  styles: [`
    .detail-container {
      padding: 24px;
      max-width: 800px;
      margin: 0 auto;
    }
    .header {
      display: flex;
      align-items: center;
      gap: 16px;
      margin-bottom: 24px;
    }
    .detail-card {
      padding: 16px;
      border-radius: 12px;
    }
    .product-icon {
      background: #e8eaf6;
      display: flex;
      align-items: center;
      justify-content: center;
      color: #3f51b5;
    }
    .detail-grid {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 24px;
      padding: 24px 0;
    }
    .detail-item {
      display: flex;
      flex-direction: column;
    }
    .label {
      font-size: 0.85rem;
      color: #757575;
      margin-bottom: 4px;
    }
    .value {
      font-size: 1.1rem;
      font-weight: 500;
    }
    .value.warn {
      color: #f44336;
    }
    .description {
      padding-top: 24px;
    }
    .description h3 {
      margin-bottom: 8px;
    }
    .loading {
      padding: 48px;
      text-align: center;
    }
  `]
})
export class ProductDetailComponent implements OnInit {
  product?: Product;

  constructor(
    private route: ActivatedRoute,
    private productService: ProductService
  ) { }

  ngOnInit(): void {
    this.route.paramMap.subscribe(params => {
      const id = params.get('id');
      console.log('ProductDetail: Route ID =', id);
      if (id) {
        this.productService.getProduct(id).subscribe({
          next: (p) => {
            console.log('ProductDetail: Received product =', p);
            this.product = p;
          },
          error: (err) => {
            console.error('ProductDetail: Load failure for ID', id, err);
            this.product = undefined;
          }
        });
      }
    });
  }
}
