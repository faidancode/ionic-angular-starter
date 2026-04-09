import { Component, input, output } from '@angular/core';
import { CommonModule } from '@angular/common';
import { IonicModule } from '@ionic/angular';
import { addIcons } from 'ionicons';
import { chevronBackOutline, chevronForwardOutline } from 'ionicons/icons';

@Component({
  selector: 'app-pagination',
  standalone: true,
  imports: [CommonModule, IonicModule],
  templateUrl: './pagination.component.html',
  styleUrls: ['./pagination.component.scss'],
})
export class PaginationComponent {
  // Input menggunakan Signal (Angular 17.1+)
  currentPage = input.required<number>();
  limit = input.required<number>();
  totalItems = input.required<number>();
  currentItemsCount = input.required<number>();
  hasMore = input.required<boolean>();

  // Events untuk dikirim ke Parent
  pageChange = output<number>();
  limitChange = output<number>();

  onLimitChange(ev: any) {
    this.limitChange.emit(ev.detail.value);
  }

  prevPage() {
    if (this.currentPage() > 1) {
      this.pageChange.emit(this.currentPage() - 1);
    }
  }

  nextPage() {
    if (this.hasMore()) {
      this.pageChange.emit(this.currentPage() + 1);
    }
  }

  constructor() {
    addIcons({
      chevronBackOutline,
      chevronForwardOutline,
    });
  }
}
