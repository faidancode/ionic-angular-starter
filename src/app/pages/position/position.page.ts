import { CommonModule } from '@angular/common';
import {
  Component,
  effect,
  inject,
  OnInit,
  signal,
  ViewChild,
} from '@angular/core';
import {
  AlertController,
  IonBadge,
  IonButton,
  IonButtons,
  IonContent,
  IonFab,
  IonFabButton,
  IonHeader,
  IonIcon,
  IonMenuButton,
  IonSearchbar,
  IonTitle,
  IonToolbar,
  ModalController,
  ToastController,
} from '@ionic/angular/standalone';
import { addIcons } from 'ionicons';
import {
  add,
  addCircle,
  addOutline,
  arrowDown,
  arrowUp,
  arrowUpOutline,
  create,
  createOutline,
  layersOutline,
  peopleOutline,
  ribbonOutline,
  swapVerticalOutline,
  trash,
  trashOutline,
} from 'ionicons/icons';
import { LoaderComponent } from '../../../app/components/loader/loader.component';
import { PaginationComponent } from '../../../app/components/pagination/pagination.component';
import { Position } from '../../core/models';
import { AuthService } from '../../core/services/auth.service';
import { PositionService } from '../../core/services/position.service';
import { PositionFormComponent } from './position-form.component';
import { AppHeaderComponent } from '../../../app/components/header/app.header.component';

@Component({
  selector: 'app-positions',
  standalone: true,
  imports: [
    IonHeader,
    IonToolbar,
    IonTitle,
    IonContent,
    IonButtons,
    IonButton,
    IonMenuButton,
    IonBadge,
    IonIcon,
    IonSearchbar,
    IonFab,
    IonFabButton,
    AppHeaderComponent,
    LoaderComponent,
    PaginationComponent,
    CommonModule,
  ],
  templateUrl: './position.page.html',
  styleUrl: './position.page.scss',
})
export class PositionsPage implements OnInit {
  @ViewChild(IonContent) content!: IonContent;
  auth = inject(AuthService);
  positionService = inject(PositionService);
  private modalCtrl = inject(ModalController);
  private alert = inject(AlertController);
  private toast = inject(ToastController);

  constructor() {
    addIcons({
      addOutline,
      addCircle,
      createOutline,
      trashOutline,
      ribbonOutline,
      layersOutline,
      arrowUpOutline,
      add,
      create,
      trash,
      peopleOutline,
      arrowUp,
      arrowDown,
      swapVerticalOutline,
    });

    effect(() => {
      const page = this.page();
      const limit = this.limit();
      const search = this.search();
      const sort = this.sortState();

      const sortQuery = `${sort.field}:${sort.direction}`;

      this.positionService
        .fetchAll(page, false, search, limit, sortQuery)
        .subscribe(() => {
          // Tunggu hingga render selesai
          setTimeout(() => {
            if (limit != 50) {
              this.content?.scrollToTop(300);
            } else {
              this.content?.scrollToTop(600);
            }
          }, 100); // Beri sedikit jeda lebih lama (100ms) untuk rendering DOM
        });
    });
  }

  sortState = signal<{ field: string; direction: 'asc' | 'desc' }>({
    field: 'createdAt',
    direction: 'desc',
  });
  limit = signal(10);
  page = signal(1);
  search = signal('');

  ngOnInit() {}

  private searchTimeout: any;

  onSearch(event: any) {
    const value = event.target.value;

    clearTimeout(this.searchTimeout);
    this.searchTimeout = setTimeout(() => {
      this.search.set(value);
      this.page.set(1); // reset page saat search
    }, 300);
  }

  onSort(field: string) {
    const current = this.sortState();
    const newDirection =
      current.field === field && current.direction === 'asc' ? 'desc' : 'asc';

    this.sortState.set({ field, direction: newDirection });
    this.page.set(1);
  }

  onLimitChange(newLimit: number) {
    this.limit.set(newLimit);
    this.page.set(1);
    console.log(this.limit());
    console.log('New limit set to:', newLimit);
  }

  onPageChange(newPage: number) {
    this.page.set(newPage);
  }

  loadMore(event: any) {
    this.positionService
      .fetchAll(this.positionService.page() + 1, true)
      .subscribe({
        next: () => {
          event.target.complete();
          // Jika sudah tidak ada data lagi, disable infinite scroll
          if (!this.positionService.hasMore()) {
            event.target.disabled = true;
          }
        },
        error: () => event.target.complete(),
      });
  }

  // Scroll to top button
  showScrollToTop = signal(false);

  onContentScroll(event: any) {
    const scrollTop = event.detail.scrollTop;
    this.showScrollToTop.set(scrollTop > 300);
  }

  scrollToTop() {
    this.content.scrollToTop(500);
  }
  // End of scroll to top logic

  refresh() {
    this.page.set(1); // trigger effect
  }

  async openAddModal() {
    const m = await this.modalCtrl.create({
      component: PositionFormComponent,
      componentProps: { position: null },
    });
    await m.present();

    const { role } = await m.onWillDismiss();
    if (role === 'confirm') {
      this.refresh();
      this.showToast('Jabatan berhasil ditambahkan', 'success');
    }
  }

  async openEditModal(pos: Position) {
    const m = await this.modalCtrl.create({
      component: PositionFormComponent,
      componentProps: { position: pos },
    });
    await m.present();

    const { role } = await m.onWillDismiss();

    if (role === 'confirm') {
      this.refresh();
      this.showToast('Jabatan berhasil diperbarui', 'success');
    }
  }

  async confirmDelete(pos: Position) {
    const a = await this.alert.create({
      header: 'Hapus Jabatan',
      message: `Apakah anda yakin ingin menghapus ${pos.name}?`,
      buttons: [
        { text: 'Batal', role: 'cancel' },
        {
          text: 'Hapus',
          role: 'destructive',
          handler: () =>
            this.positionService.remove(pos.id).subscribe({
              next: () => {
                this.refresh();
                this.showToast('Jabatan berhasil dihapus', 'success');
              },
              error: () => this.showToast('Gagal menghapus jabatan', 'danger'),
            }),
        },
      ],
    });
    await a.present();
  }

  private async showToast(
    message: string,
    color: 'success' | 'warning' | 'danger',
  ) {
    const t = await this.toast.create({
      message,
      duration: 2000,
      color,
      position: 'bottom',
    });
    await t.present();
  }
}
