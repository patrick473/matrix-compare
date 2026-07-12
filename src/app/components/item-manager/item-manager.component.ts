import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { MatrixStateService } from '../../services/matrix-state.service';
import { Item } from '../../models/matrix.model';

@Component({
  selector: 'app-item-manager',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <section class="manager-panel">
      <h2>Items</h2>
      <div class="add-row">
        <input [(ngModel)]="newLabel" placeholder="Item label" (keyup.enter)="add()" />
        <button (click)="add()" [disabled]="!newLabel.trim()">Add</button>
      </div>
      <ul>
        @for (item of items(); track item.id) {
          <li class="item-row">
            <input [(ngModel)]="item.label" (blur)="rename(item)" class="inline-edit" />
            <button class="delete-btn" (click)="delete(item.id)" title="Delete">✕</button>
          </li>
        }
        @empty {
          <li class="empty">No items yet. Add one above.</li>
        }
      </ul>
    </section>
  `,
  styles: [`
    .manager-panel { padding: 12px; }
    h2 { margin-bottom: 8px; font-size: 1rem; font-weight: 600; }
    .add-row { display: flex; gap: 6px; margin-bottom: 10px; }
    .add-row input { flex: 1; padding: 4px 6px; }
    ul { list-style: none; padding: 0; margin: 0; }
    .item-row { display: flex; align-items: center; gap: 6px; padding: 4px 0; border-bottom: 1px solid #eee; }
    .inline-edit { flex: 1; border: 1px solid transparent; padding: 2px 4px; border-radius: 3px; }
    .inline-edit:focus { border-color: #aaa; outline: none; }
    .delete-btn { color: #c00; }
    button { padding: 2px 8px; cursor: pointer; }
    button:disabled { opacity: 0.4; cursor: default; }
    .empty { color: #888; font-style: italic; padding: 6px 0; }
  `]
})
export class ItemManagerComponent {
  private svc = inject(MatrixStateService);
  items = () => this.svc['_state$'].value.items;

  newLabel = '';

  add() {
    const label = this.newLabel.trim();
    if (!label) return;
    this.svc.addItem(label);
    this.newLabel = '';
  }

  rename(item: Item) {
    this.svc.renameItem(item.id, item.label);
  }

  delete(id: string) {
    this.svc.deleteItem(id);
  }
}
