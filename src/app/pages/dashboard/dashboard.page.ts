import { Component, OnInit, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import {
  IonButtons,
  IonContent,
  IonHeader,
  IonIcon,
  IonMenuButton,
  IonSpinner,
  IonTitle,
  IonToolbar
} from '@ionic/angular/standalone';
import { addIcons } from 'ionicons';
import {
  briefcase,
  briefcaseOutline,
  business,
  checkmarkCircle,
  female,
  femaleOutline,
  fingerPrintOutline,
  logOut,
  male,
  maleOutline,
  personOutline,
  time,
} from 'ionicons/icons';
import { AuthService } from '../../core/services/auth.service';
import { DashboardService } from '../../core/services/dashboard.service';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [
    RouterLink,
    IonToolbar,
    IonTitle,
    IonContent,
    IonButtons,
    IonMenuButton,
    IonHeader,
    IonIcon,
    IonSpinner,
    RouterLink,
  ],
  templateUrl: './dashboard.page.html',
  styleUrls: ['./dashboard.page.scss'],
})
export class DashboardPage implements OnInit {
  auth = inject(AuthService);
  dashboardService = inject(DashboardService);

  constructor() {
    addIcons({
      checkmarkCircle,
      business,
      briefcase,
      time,
      male,
      female,
      logOut,
      fingerPrintOutline,
      briefcaseOutline,
      maleOutline,
      femaleOutline,
      personOutline,
    });
  }

  ngOnInit() {
    this.dashboardService.fetchSummary().subscribe();
    if (this.auth.currentUser()?.role === 'User') {
      this.dashboardService.fetchPositionsTotal().subscribe();
    }
  }
}
