import { Component, input } from '@angular/core';
import { IonSpinner } from '@ionic/angular/standalone';

@Component({
  selector: 'app-loader',
  standalone: true,
  imports: [IonSpinner],
  templateUrl: './loader.component.html',
  styleUrls: ['./loader.component.scss'],
})
export class LoaderComponent {
  // Gunakan Signal Input agar modern dan reaktif
  isVisible = input<boolean>(false);
  message = input<string>('');
}
