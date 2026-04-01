import { Component, EventEmitter, Input, Output } from '@angular/core';
import { IProduct } from '../../models/iproduct';
import { CommonModule, CurrencyPipe, UpperCasePipe } from '@angular/common';
import { StockStatusPipePipe } from '../../pipes/stock-status-pipe-pipe';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-product-card',
  imports: [CurrencyPipe, UpperCasePipe, CommonModule, StockStatusPipePipe, RouterLink],
  templateUrl: './product-card.html',
  styleUrl: './product-card.css',
})
export class ProductCard {
  @Input() product!: IProduct;
  @Output() bought = new EventEmitter<number>();
  @Output() viewed = new EventEmitter<number>();
  @Output() delete = new EventEmitter<number>();
  @Output() update = new EventEmitter<number>();
  onBought(): void {
    this.bought.emit(this.product.id);
  }

  onViewed(): void {
    this.viewed.emit(this.product.id);
  }

  onDelete(): void {
    this.delete.emit(this.product.id);
  }

  onUpdate(): void {
    this.update.emit(this.product.id);
  }
}
