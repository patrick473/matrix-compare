import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatrixStateService } from '../../services/matrix-state.service';

@Component({
  selector: 'app-reset-dialog',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './reset-dialog.component.html',
  styleUrls: ['./reset-dialog.component.scss'],
})
export class ResetDialogComponent {
  private svc = inject(MatrixStateService);
  open = false;

  show() { this.open = true; }

  cancel() { this.open = false; }

  confirm() {
    this.svc.reset();
    this.open = false;
  }
}
