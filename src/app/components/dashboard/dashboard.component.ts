import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatCardModule } from '@angular/material/card';
import { MatGridListModule } from '@angular/material/grid-list';
import { MatIconModule } from '@angular/material/icon';
import { ProductService } from '../../services/product.service';
import { OrderService } from '../../services/order.service';
import { SupplierService } from '../../services/supplier.service';
import { forkJoin, of } from 'rxjs';
import { catchError } from 'rxjs/operators';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule, MatCardModule, MatGridListModule, MatIconModule],
  template: `
    <div class="dashboard-container">
      <h1 class="mat-h1">Inventory Dashboard</h1>
      
      <mat-grid-list cols="4" rowHeight="150px" gutterSize="16px">
        <mat-grid-tile>
          <mat-card class="dashboard-card total-products">
            <mat-card-header>
              <mat-card-title>Total Products</mat-card-title>
              <mat-icon mat-card-avatar>inventory_2</mat-icon>
            </mat-card-header>
            <mat-card-content>
              <div class="metric-value">{{ metrics.totalProducts }}</div>
            </mat-card-content>
          </mat-card>
        </mat-grid-tile>

        <mat-grid-tile>
          <mat-card class="dashboard-card low-stock">
            <mat-card-header>
              <mat-card-title>Low Stock Items</mat-card-title>
              <mat-icon mat-card-avatar color="warn">warning</mat-icon>
            </mat-card-header>
            <mat-card-content>
              <div class="metric-value">{{ metrics.lowStockCount }}</div>
            </mat-card-content>
          </mat-card>
        </mat-grid-tile>

        <mat-grid-tile>
          <mat-card class="dashboard-card pending-orders">
            <mat-card-header>
              <mat-card-title>Pending Orders</mat-card-title>
              <mat-icon mat-card-avatar color="accent">shopping_cart</mat-icon>
            </mat-card-header>
            <mat-card-content>
              <div class="metric-value">{{ metrics.pendingOrders }}</div>
            </mat-card-content>
          </mat-card>
        </mat-grid-tile>

        <mat-grid-tile>
          <mat-card class="dashboard-card total-suppliers">
            <mat-card-header>
              <mat-card-title>Total Suppliers</mat-card-title>
              <mat-icon mat-card-avatar>business</mat-icon>
            </mat-card-header>
            <mat-card-content>
              <div class="metric-value">{{ metrics.totalSuppliers }}</div>
            </mat-card-content>
          </mat-card>
        </mat-grid-tile>
      </mat-grid-list>
    </div>
  `,
  styles: [`
    .dashboard-container {
      padding: 24px;
    }
    .dashboard-card {
      width: 100%;
      height: 100%;
      display: flex;
      flex-direction: column;
      justify-content: center;
      background: rgba(255, 255, 255, 0.8);
      backdrop-filter: blur(10px);
      border-radius: 12px;
      box-shadow: 0 4px 6px rgba(0,0,0,0.1);
      transition: transform 0.3s ease;
    }
    .dashboard-card:hover {
      transform: translateY(-5px);
    }
    .metric-value {
      font-size: 2.5rem;
      font-weight: bold;
      text-align: center;
      margin-top: 10px;
      color: #3f51b5;
    }
    .mat-card-header {
      justify-content: space-between;
    }
  `]
})
export class DashboardComponent implements OnInit {
  metrics = {
    totalProducts: 0,
    lowStockCount: 0,
    pendingOrders: 0,
    totalSuppliers: 0
  };

  constructor(
    private productService: ProductService,
    private supplierService: SupplierService,
    private orderService: OrderService,
    private cdr: ChangeDetectorRef
  ) { }

  ngOnInit(): void {
    this.loadMetrics();
  }

  loadMetrics(): void {
    console.log('[Dashboard] Fetching metrics...');
    forkJoin({
      products: this.productService.getProducts().pipe(catchError((e) => { console.error('Products error', e); return of([]); })),
      suppliers: this.supplierService.getSuppliers().pipe(catchError((e) => { console.error('Suppliers error', e); return of([]); })),
      orders: this.orderService.getOrders().pipe(catchError((e) => { console.error('Orders error', e); return of([]); }))
    }).subscribe({
      next: ({ products, suppliers, orders }) => {
        console.log('[Dashboard] Raw data received:', { products, suppliers, orders });

        if (products.length > 0 || suppliers.length > 0 || orders.length > 0) {
          this.metrics.totalProducts = products.length;
          this.metrics.lowStockCount = products.filter(p => {
            const qty = Number(p.quantity);
            const lvl = Number(p.reorderLevel);
            return !isNaN(qty) && !isNaN(lvl) && qty <= lvl;
          }).length;
          this.metrics.totalSuppliers = suppliers.length;
          this.metrics.pendingOrders = orders.filter(o => o.status === 'Pending').length;
          console.log('[Dashboard] Metrics successfully updated:', this.metrics);

          this.cdr.detectChanges();
        } else {
          console.warn('[Dashboard] Received empty data set, skipping update to prevent reset.');
        }
      },
      error: (err) => console.error('[Dashboard] Critical metrics load failure:', err)
    });
  }
}
