
import { Injectable, inject } from '@angular/core';
import { Observable } from 'rxjs';
import { ApiService } from './api.service';
import { Product } from '../models/product.model';

@Injectable({
    providedIn: 'root'
})
export class ProductService {

    private api = inject(ApiService);

    getProducts(): Observable<Product[]> {
        return this.api.get<Product[]>('products');
    }

    getProductById(id: string): Observable<Product> {
        return this.api.get<Product>(`products/${id}`);
    }

    createProduct(product: Partial<Product>): Observable<Product> {
        return this.api.post<Product>('products', product);
    }

    updateProduct(id: string, product: Partial<Product>): Observable<Product> {
        return this.api.patch<Product>(`products/${id}`, product);
    }

    deleteProduct(id: string): Observable<Product> {
        return this.api.delete<Product>(`products/${id}`);
    }

    adjustStock(id: string, delta: number): Observable<Product> {
        return this.api.post<Product>(`products/${id}/adjust-stock`, { delta });
    }

    getLowStockProducts(threshold = 5): Observable<Product[]> {
        return this.api.get<Product[]>('products/low-stock', { threshold });
    }
}
