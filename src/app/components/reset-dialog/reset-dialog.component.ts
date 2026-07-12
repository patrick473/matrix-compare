import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatrixStateService } from '../../services/matrix-state.service';

@Component({
  selector: 'app-reset-dialog',
  standalone: true,
  imports: [CommonModule],
  template: `
    @if (open) {
      <div class="backdrop" (click)="cancel()">
        <div class="dialog" (click)="$event.stopPropagation()">
          <h3>Reset Board?</h3>
          <p>This will permanently delete all criteria, items, and cell values. This action cannot be undone.</p>
          <div class="actions">
            <button class="cancel-btn" (click)="cancel()">Cancel</button>
            <button class="confirm-btn" (click)="confirm()">Reset</button>
          </div>
        </div>
      </div>
    }
  `,
  styles: [`
    .backdrop { position: fixed; inset: 0; background: rgba(0,0,0,0.4); display: flex; align-items: center; justify-content: center; z-index: 1000; }
    .dialog { background: #fff; border-radius: 8px; padding: 24px; max-width: 380px; width: 90%; box-shadow: 0 8px 32px rgba(0,0,0,0.2); }
    h3 { margin: 0 0 12px; font-size: 1.1rem; }
    p { color: #555; margin-bottom: 20px; }
    .actions { display: flex; gap: 10px; justify-content: flex-end; }
    .cancel-btn { padding: 8px 16px; cursor: pointer; background: #f0f0f0; border: 1px solid #ccc; border-radius: 4px; }
    .confirm-btn { padding: 8px 16px; cursor: pointer; background: #c00; color: #fff; border: none; border-radius: 4px; }
    .confirm-btn:hover { background: #a00; }
  `]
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
