import { Component, OnInit, ViewChild } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatTableModule, MatTableDataSource } from '@angular/material/table';
import { MatPaginatorModule, MatPaginator } from '@angular/material/paginator';
import { MatChipsModule } from '@angular/material/chips';
import { OrderService } from '../../services/order.service';
import { Order } from '../../models/order.interface';

@Component({
  selector: 'app-order-tracker',
  standalone: true,
  imports: [CommonModule, MatTableModule, MatPaginatorModule, MatChipsModule],
  template: `
    <div class="list-container">
      <h1 class="mat-h1">Order Tracking</h1>

      <div class="mat-elevation-z8 table-responsive">
        <table mat-table [dataSource]="dataSource">

          <ng-container matColumnDef="id">
            <th mat-header-cell *matHeaderCellDef> Order ID </th>
            <td mat-cell *matCellDef="let element"> #ORD-{{element.id}} </td>
          </ng-container>

          <ng-container matColumnDef="date">
            <th mat-header-cell *matHeaderCellDef> Order Date </th>
            <td mat-cell *matCellDef="let element"> {{element.orderDate | date:'mediumDate'}} </td>
          </ng-container>

          <ng-container matColumnDef="status">
            <th mat-header-cell *matHeaderCellDef> Status </th>
            <td mat-cell *matCellDef="let element">
              <mat-chip-set>
                <mat-chip [class.pending]="element.status === 'Pending'" 
                          [class.delivered]="element.status === 'Delivered'">
                  {{element.status}}
                </mat-chip>
              </mat-chip-set>
            </td>
          </ng-container>

          <ng-container matColumnDef="total">
            <th mat-header-cell *matHeaderCellDef> Total Cost </th>
            <td mat-cell *matCellDef="let element"> {{element.totalCost | currency}} </td>
          </ng-container>

          <tr mat-header-row *matHeaderRowDef="displayedColumns"></tr>
          <tr mat-row *matRowDef="let row; columns: displayedColumns;"></tr>
        </table>

        <mat-paginator [pageSizeOptions]="[10, 20]" aria-label="Select page of orders"></mat-paginator>
      </div>
    </div>
  `,
  styles: [`
    .list-container {
      padding: 24px;
    }
    .table-responsive {
      border-radius: 8px;
      overflow: hidden;
    }
    table {
      width: 100%;
    }
    .pending {
      --mdc-chip-elevated-container-color: #fff3e0;
      color: #e65100;
    }
    .delivered {
      --mdc-chip-elevated-container-color: #e8f5e9;
      color: #2e7d32;
    }
  `]
})
export class OrderTrackerComponent implements OnInit {
  displayedColumns: string[] = ['id', 'date', 'status', 'total'];
  dataSource!: MatTableDataSource<Order>;

  @ViewChild(MatPaginator) paginator!: MatPaginator;

  constructor(private orderService: OrderService) { }

  ngOnInit(): void {
    this.loadOrders();
  }

  loadOrders(): void {
    this.orderService.getOrders().subscribe(orders => {
      this.dataSource = new MatTableDataSource(orders);
      this.dataSource.paginator = this.paginator;
    });
  }
}
