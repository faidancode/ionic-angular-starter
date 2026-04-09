import { Injectable, inject, signal } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { map, tap } from 'rxjs/operators';
import { environment } from '../../../environments/environment';
import {
  ApiResponse,
  DashboardPositionsTotal,
  DashboardSummary,
} from '../models';

@Injectable({ providedIn: 'root' })
export class DashboardService {
  private http = inject(HttpClient);

  private _summary = signal<DashboardSummary | null>(null);
  readonly summary = this._summary.asReadonly();

  private _positionsTotal = signal<DashboardPositionsTotal | null>(null);
  readonly positionsTotal = this._positionsTotal.asReadonly();

  fetchSummary() {
    return this.http
      .get<ApiResponse<DashboardSummary>>(
        `${environment.BASE_URL}/dashboard/summary`
      )
      .pipe(
        // Ambil isi properti 'data' dari envelope
        map((response) => response.data),
        // Set value ke Signal
        tap((data) => this._summary.set(data))
      );
  }

  fetchPositionsTotal() {
    return this.http
      .get<ApiResponse<DashboardPositionsTotal>>(
        `${environment.BASE_URL}/dashboard/positions-total`
      )
      .pipe(
        // Ambil isi properti 'data' dari envelope
        map((response) => response.data),
        // Set value ke Signal
        tap((data) => this._positionsTotal.set(data))
      );
  }
}
