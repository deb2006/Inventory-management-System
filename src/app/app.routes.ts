import { Routes } from '@angular/router';
import { DashboardComponent } from './components/dashboard/dashboard.component';
import { authGuard } from './guards/auth.guard';

export const routes: Routes = [
    { path: '', redirectTo: '/dashboard', pathMatch: 'full' },
    { path: 'dashboard', component: DashboardComponent },
    {
        path: 'products',
        canActivate: [authGuard],
        children: [
            {
                path: '',
                loadComponent: () => import('./components/product-list/product-list.component').then(m => m.ProductListComponent)
            },
            {
                path: ':id',
                loadComponent: () => import('./components/product-detail/product-detail.component').then(m => m.ProductDetailComponent)
            }
        ]
    },
    {
        path: 'suppliers',
        canActivate: [authGuard],
        loadComponent: () => import('./components/supplier-list/supplier-list.component').then(m => m.SupplierListComponent)
    },
    {
        path: 'orders',
        canActivate: [authGuard],
        loadComponent: () => import('./components/order-tracker/order-tracker.component').then(m => m.OrderTrackerComponent)
    },
    { path: '**', redirectTo: '/dashboard' }
];
