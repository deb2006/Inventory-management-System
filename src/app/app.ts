import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterOutlet, RouterLink, RouterLinkActive } from '@angular/router';
import { MatToolbarModule } from '@angular/material/toolbar';
import { MatSidenavModule } from '@angular/material/sidenav';
import { MatListModule } from '@angular/material/list';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [
    CommonModule,
    RouterOutlet,
    RouterLink,
    RouterLinkActive,
    MatToolbarModule,
    MatSidenavModule,
    MatListModule,
    MatIconModule,
    MatButtonModule
  ],
  template: `
    <mat-toolbar color="primary" class="toolbar">
      <button mat-icon-button (click)="sidenav.toggle()">
        <mat-icon>menu</mat-icon>
      </button>
      <span>Inventory & Tracking System</span>
      <span class="spacer"></span>
      <button mat-button routerLink="/dashboard" routerLinkActive="active-link">Dashboard</button>
      <button mat-button routerLink="/products" routerLinkActive="active-link">Products</button>
      <button mat-button routerLink="/suppliers" routerLinkActive="active-link">Suppliers</button>
      <button mat-button routerLink="/orders" routerLinkActive="active-link">Orders</button>
    </mat-toolbar>

    <mat-sidenav-container class="sidenav-container">
      <mat-sidenav #sidenav mode="side" opened class="sidenav">
        <mat-nav-list>
          <a mat-list-item routerLink="/dashboard" routerLinkActive="active-list-item">
            <mat-icon matListItemIcon>dashboard</mat-icon>
            <span matListItemTitle>Dashboard</span>
          </a>
          <a mat-list-item routerLink="/products" routerLinkActive="active-list-item">
            <mat-icon matListItemIcon>inventory_2</mat-icon>
            <span matListItemTitle>Products</span>
          </a>
          <a mat-list-item routerLink="/suppliers" routerLinkActive="active-list-item">
            <mat-icon matListItemIcon>business</mat-icon>
            <span matListItemTitle>Suppliers</span>
          </a>
          <a mat-list-item routerLink="/orders" routerLinkActive="active-list-item">
            <mat-icon matListItemIcon>shopping_cart</mat-icon>
            <span matListItemTitle>Orders</span>
          </a>
        </mat-nav-list>
      </mat-sidenav>

      <mat-sidenav-content class="content">
        <router-outlet></router-outlet>
      </mat-sidenav-content>
    </mat-sidenav-container>
  `,
  styles: [`
    .spacer {
      flex: 1 1 auto;
    }
    .sidenav-container {
      height: calc(100vh - 64px);
    }
    .sidenav {
      width: 200px;
      background: #f5f5f5;
    }
    .content {
      padding: 0;
      background: #fafafa;
    }
    .toolbar {
      position: sticky;
      top: 0;
      z-index: 1000;
      box-shadow: 0 2px 5px rgba(0,0,0,0.1);
    }
    .active-link {
      background: rgba(255, 255, 255, 0.2);
    }
    .active-list-item {
      color: #3f51b5 !important;
      background: rgba(63, 81, 181, 0.1);
    }
  `]
})
export class AppComponent { }
