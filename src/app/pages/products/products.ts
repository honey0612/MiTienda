import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { PRODUCTOS, Producto } from '../../../pages/products/productos';

@Component({
  selector: 'app-products',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './products.html',
  styleUrls: ['./products.css']
})
export class Products {
  productos: Producto[] = PRODUCTOS;
}
