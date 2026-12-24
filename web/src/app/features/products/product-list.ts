
import { Component, inject, signal, computed, ChangeDetectionStrategy } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CurrencyPipe } from '@angular/common';
import { HttpErrorResponse } from '@angular/common/http';

import { ProductService } from '../../core/product.service';
import { Product } from '../../models/product.model';

@Component({
    selector: 'app-product-list',
    standalone: true,
    imports: [FormsModule, CurrencyPipe],
    templateUrl: './product-list.html',
    changeDetection: ChangeDetectionStrategy.OnPush
})
export class ProductList {

    private productService = inject(ProductService);

    // Product data
    products = signal<Product[]>([]);
    selectedProduct = signal<Product | null>(null);

    // Loading and messages
    loading = signal(false);
    error = signal('');
    message = signal('');

    // Input values
    productId = '';
    delta = 1;

    threshold = signal(5);

    // Product form
    product = {
        name: '',
        sku: '',
        category: '',
        price: 0,
        quantity: 0
    };

    // Computed values
    inStockCount = computed(() =>
        this.products().filter(p => p.quantity > 0).length
    );

    lowStockCount = computed(() =>
        this.products().filter(p => p.quantity <= this.threshold()).length
    );

    // Clear messages
    clearMessages() {
        this.error.set('');
        this.message.set('');
    }

    // Handle API errors
    handleError(err: HttpErrorResponse) {
        this.loading.set(false);

        if (err.status === 409) {
            this.error.set('SKU already exists. Please use another SKU.');
        } else if (err.status === 404) {
            this.error.set('Product not found.');
        } else if (err.status === 0) {
            this.error.set('Cannot connect to backend. Check whether NestJS is running.');
        } else {
            this.error.set(
                err.error?.message || 'Something went wrong.'
            );
        }
    }

    // 1. GET ALL PRODUCTS
    getAllProducts() {
        this.clearMessages();
        this.selectedProduct.set(null);
        this.loading.set(true);

        this.productService.getProducts().subscribe({
            next: (data) => {
                console.log('Products API response:', data);

                this.products.set(data);
                this.loading.set(false);

                if (data.length === 0) {
                    this.message.set('No products found in the database.');
                } else {
                    this.message.set('Products loaded successfully!');
                }
            },

            error: (err: HttpErrorResponse) => {
                console.error('Get products error:', err);
                this.handleError(err);
            }
        });
    }

    // 2. GET PRODUCT BY ID
    getProductById() {
        if (!this.productId.trim()) {
            this.error.set('Please enter a product ID.');
            return;
        }

        this.clearMessages();
        this.loading.set(true);

        this.productService.getProductById(this.productId).subscribe({
            next: (data) => {
                this.selectedProduct.set(data);
                this.loading.set(false);
                this.message.set('Product found successfully!');
            },

            error: (err: HttpErrorResponse) => {
                this.handleError(err);
            }
        });
    }

    // 3. CREATE PRODUCT
    createProduct() {
        this.clearMessages();

        if (
            !this.product.name.trim() ||
            !this.product.sku.trim() ||
            !this.product.category.trim()
        ) {
            this.error.set('Please fill in all required product fields.');
            return;
        }

        this.loading.set(true);

        this.productService.createProduct(this.product).subscribe({
            next: (data) => {
                this.products.update(items => [...items, data]);

                this.loading.set(false);
                this.message.set('Product created successfully!');

                this.product = {
                    name: '',
                    sku: '',
                    category: '',
                    price: 0,
                    quantity: 0
                };
            },

            error: (err: HttpErrorResponse) => {
                this.handleError(err);
            }
        });
    }

    // 4. UPDATE PRODUCT
    updateProduct() {
        if (!this.productId.trim()) {
            this.error.set('Please enter a product ID.');
            return;
        }

        this.clearMessages();
        this.loading.set(true);

        this.productService.updateProduct(
            this.productId,
            this.product
        ).subscribe({
            next: (data) => {
                this.products.update(items =>
                    items.map(item =>
                        item.id === data.id ? data : item
                    )
                );

                this.selectedProduct.set(data);
                this.loading.set(false);
                this.message.set('Product updated successfully!');
            },

            error: (err: HttpErrorResponse) => {
                this.handleError(err);
            }
        });
    }

    // 5. DELETE PRODUCT
    deleteProduct() {
        if (!this.productId.trim()) {
            this.error.set('Please enter a product ID.');
            return;
        }

        const confirmed = confirm(
            'Are you sure you want to delete this product?'
        );

        if (!confirmed) {
            return;
        }

        this.clearMessages();
        this.loading.set(true);

        this.productService.deleteProduct(this.productId).subscribe({
            next: () => {
                this.products.update(items =>
                    items.filter(item => item.id !== this.productId)
                );

                this.selectedProduct.set(null);
                this.loading.set(false);
                this.message.set('Product deleted successfully!');
            },

            error: (err: HttpErrorResponse) => {
                this.handleError(err);
            }
        });
    }

    // 6. ADJUST STOCK
    adjustStock() {
        if (!this.productId.trim()) {
            this.error.set('Please enter a product ID.');
            return;
        }

        if (!Number.isInteger(this.delta) || this.delta === 0) {
            this.error.set('Enter a non-zero whole number for stock adjustment.');
            return;
        }

        this.clearMessages();
        this.loading.set(true);

        this.productService.adjustStock(
            this.productId,
            this.delta
        ).subscribe({
            next: (data) => {
                this.products.update(items =>
                    items.map(item =>
                        item.id === data.id ? data : item
                    )
                );

                this.selectedProduct.set(data);
                this.loading.set(false);
                this.message.set('Stock updated successfully!');
            },

            error: (err: HttpErrorResponse) => {
                this.handleError(err);
            }
        });
    }

    // 7. GET LOW STOCK PRODUCTS
    getLowStockProducts() {
        this.clearMessages();
        this.selectedProduct.set(null);
        this.loading.set(true);

        this.productService.getLowStockProducts(
            this.threshold()
        ).subscribe({
            next: (data) => {
                this.products.set(data);
                this.loading.set(false);
                this.message.set('Low-stock products loaded successfully!');
            },

            error: (err: HttpErrorResponse) => {
                this.handleError(err);
            }
        });
    }

    // Reset dashboard
    resetDashboard() {
        this.productId = '';
        this.delta = 1;
        this.threshold.set(5);

        this.products.set([]);
        this.selectedProduct.set(null);

        this.clearMessages();
    }
}
