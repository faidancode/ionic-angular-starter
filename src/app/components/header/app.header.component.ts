import { CommonModule } from '@angular/common';
import { Component, input, output } from '@angular/core';
import {
  IonButtons,
  IonHeader,
  IonMenuButton,
  IonTitle,
  IonToolbar,
  IonButton,
  IonIcon,
} from '@ionic/angular/standalone';

@Component({
  selector: 'app-header',
  standalone: true,
  imports: [
    CommonModule,
    IonHeader,
    IonToolbar,
    IonTitle,
    IonButtons,
    IonMenuButton,
    IonButton,
    IonIcon,
  ],
  template: `
    <ion-header class="ion-no-border">
      <ion-toolbar>
        <ion-buttons slot="start">
          <ion-menu-button color="primary" />
        </ion-buttons>

        <ion-title>{{ title() }}</ion-title>

        <ion-buttons slot="end">
          @if (showAddButton()) {
            <!-- Desktop -->
            <button
              class="add-btn ion-hide-md-down"
              (click)="onAddClick.emit()"
            >
              <ion-icon name="add-outline"></ion-icon>
              {{ addLabel() }}
            </button>

            <!-- Mobile -->
            <ion-button class="ion-hide-md-up" (click)="onAddClick.emit()">
              <ion-icon
                name="add-circle"
                slot="icon-only"
                color="secondary"
              ></ion-icon>
            </ion-button>
          }

          <!-- fallback slot kalau mau custom -->
          <ng-content select="[end]"></ng-content>
        </ion-buttons>
      </ion-toolbar>
    </ion-header>
  `,
})
export class AppHeaderComponent {
  title = input<string>('');

  // control
  showAddButton = input(false);
  addLabel = input('TAMBAH DATA');

  // event
  onAddClick = output<void>();
}
