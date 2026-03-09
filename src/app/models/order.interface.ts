export enum OrderStatus {
    PENDING = 'Pending',
    SHIPPED = 'Shipped',
    DELIVERED = 'Delivered',
    CANCELLED = 'Cancelled'
}

export interface Order {
    id: string | number;
    productId: string | number;
    supplierId: string | number;
    quantity: number;
    orderDate: Date;
    deliveryDate?: Date;
    status: OrderStatus;
    totalCost: number;
}
