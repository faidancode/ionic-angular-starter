import { Component, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import {
  IonButton,
  IonContent,
  IonIcon,
  IonInput,
  IonLabel,
  IonSpinner
} from '@ionic/angular/standalone';
import { addIcons } from 'ionicons';
import {
  alertCircle,
  eyeOffOutline,
  eyeOutline,
  lockClosedOutline,
  mailOutline,
} from 'ionicons/icons';
import { AuthService } from '../../core/services/auth.service';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [
    FormsModule,
    IonContent,
    IonLabel,
    IonInput,
    IonButton,
    IonSpinner,
    IonIcon,
  ],
  templateUrl: './login.page.html',
  styleUrls: ['./login.page.scss'],
})
export class LoginPage {
  private auth = inject(AuthService);

  constructor() {
    addIcons({
      mailOutline,
      lockClosedOutline,
      alertCircle,
      eyeOutline,
      eyeOffOutline,
    });
  }

  email = '';
  password = '';
  loading = signal(false);
  errorMsg = signal('');
  showPassword = signal(false);

  ionViewDidEnter() {
    this.resetForm();
  }

  togglePassword() {
    this.showPassword.update((val) => !val);
  }

  onLogin() {
    if (!this.email || !this.password) {
      this.errorMsg.set('Email dan password wajib diisi.');
      return;
    }
    this.loading.set(true);
    this.errorMsg.set('');

    this.auth.login({ email: this.email, password: this.password }).subscribe({
      next: () => {
        this.resetForm();
        this.loading.set(false);
      },
      error: (err) => {
        this.loading.set(false);
        this.errorMsg.set(
          err?.error?.message ??
            'Login gagal. Periksa kembali kredensial Anda.',
        );
      },
    });
  }

  private resetForm() {
    this.email = '';
    this.password = '';
    this.loading.set(false);
    this.errorMsg.set('');
  }
}
