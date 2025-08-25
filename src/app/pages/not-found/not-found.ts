import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-not-found',
  standalone: true,
  imports: [CommonModule],
  template: `<div class="notfound-container">
    <h2>Página no encontrada</h2>
    <p>La ruta que intentaste acceder no existe.</p>
    <a routerLink="/" class="notfound-link">Volver al inicio</a>
  </div>`,
  styles: [`
    .notfound-container {
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      min-height: 60vh;
      background: linear-gradient(135deg, #1976d2 60%, #64b5f6 100%);
      color: #fff;
      border-radius: 16px;
      padding: 2rem;
      box-shadow: 0 2px 12px rgba(25, 118, 210, 0.15);
    }
    .notfound-link {
      margin-top: 2rem;
      color: #fff;
      background: #1976d2;
      padding: 0.8rem 1.5rem;
      border-radius: 8px;
      text-decoration: none;
      font-weight: bold;
      transition: background 0.2s;
    }
    .notfound-link:hover {
      background: #1565c0;
    }
  `]
})
export class NotFound {}
