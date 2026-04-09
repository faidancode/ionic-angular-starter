import { CommonModule } from '@angular/common';
import { Component, Input, OnInit, inject, signal } from '@angular/core';
import {
  FormBuilder,
  FormGroup,
  ReactiveFormsModule,
  Validators,
} from '@angular/forms';
import {
  IonButtons,
  IonContent,
  IonHeader,
  IonIcon,
  IonInput,
  IonSpinner,
  IonText,
  IonTitle,
  IonToggle,
  IonToolbar,
  ModalController
} from '@ionic/angular/standalone';
import { addIcons } from 'ionicons';
import { alertCircleOutline, ribbonOutline } from 'ionicons/icons';
import { Position } from '../../core/models';
import {
  PositionPayload,
  PositionService,
} from '../../core/services/position.service';

@Component({
  selector: 'app-position-form',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    IonHeader,
    IonToolbar,
    IonTitle,
    IonContent,
    IonButtons,
    IonInput,
    IonToggle,
    IonIcon,
    IonSpinner,
    IonText,
  ],
  templateUrl: './position-form.component.html',
})
export class PositionFormComponent implements OnInit {
  private fb = inject(FormBuilder);
  private modalCtrl = inject(ModalController);
  private positionService = inject(PositionService);
  constructor() {
    addIcons({alertCircleOutline,ribbonOutline});
  }

  errorMessage = signal<string | null>(null);
  loading = signal<boolean>(false);
  submitted = signal<boolean>(false);

  @Input() position: Position | null = null;

  positionForm: FormGroup = this.fb.group({
    name: ['', [Validators.required]],
    isActive: [true],
  });

  ngOnInit() {
    if (this.position) {
      this.positionForm.patchValue({
        name: this.position.name,
        isActive: this.position.isActive ?? true,
      });
    }

    // ✅ Angular-way: handle error reset di sini
    const nameControl = this.positionForm.get('name');

    nameControl?.valueChanges.subscribe(() => {
      this.errorMessage.set(null);

      if (nameControl.hasError('conflict')) {
        nameControl.setErrors(null);
      }
    });
  }

  isInvalid(controlName: string): boolean {
    const control = this.positionForm.get(controlName);
    return !!(
      control &&
      control.invalid &&
      (control.dirty || control.touched || this.submitted())
    );
  }

  onCancel() {
    this.modalCtrl.dismiss(null, 'cancel');
  }

  async onSave() {
    this.submitted.set(true);

    if (this.positionForm.invalid) {
      this.positionForm.markAllAsTouched();
      return;
    }

    const payload = this.positionForm.value as PositionPayload;
    this.loading.set(true);
    this.errorMessage.set(null);

    const request = this.position
      ? this.positionService.update(this.position.id, payload)
      : this.positionService.create(payload);

    request.subscribe({
      next: () => {
        this.loading.set(false);
        this.modalCtrl.dismiss(true, 'confirm');
      },
      error: (err) => {
        this.loading.set(false);

        if (err.statusCode === 409) {
          this.positionForm.get('name')?.setErrors({ conflict: true });
          this.errorMessage.set(err.message || 'Nama jabatan sudah digunakan.');
        } else {
          this.errorMessage.set('Terjadi kesalahan sistem. Silakan coba lagi.');
        }
      },
    });
  }
}
