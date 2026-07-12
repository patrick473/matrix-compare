import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { MatrixStateService } from '../../services/matrix-state.service';
import { Criterion, CellType } from '../../models/matrix.model';

@Component({
  selector: 'app-criteria-manager',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <section class="manager-panel">
      <h2>Criteria</h2>
      <div class="add-row">
        <input [(ngModel)]="newLabel" placeholder="Criterion label" (keyup.enter)="add()" />
        <select [(ngModel)]="newType">
          <option value="text">Text</option>
          <option value="number">Number</option>
          <option value="boolean">Boolean</option>
        </select>
        <button (click)="add()" [disabled]="!newLabel.trim()">Add</button>
      </div>
      <ul>
        @for (c of criteria(); track c.id; let i = $index) {
          <li class="item-row">
            <input [(ngModel)]="c.label" (blur)="rename(c)" class="inline-edit" />
            <select [ngModel]="c.type" (ngModelChange)="setType(c, $event)">
              <option value="text">Text</option>
              <option value="number">Number</option>
              <option value="boolean">Boolean</option>
            </select>
            <button (click)="move(i, i - 1)" [disabled]="i === 0" title="Move up">▲</button>
            <button (click)="move(i, i + 1)" [disabled]="i === criteria().length - 1" title="Move down">▼</button>
            <button class="delete-btn" (click)="delete(c.id)" title="Delete">✕</button>
          </li>
        }
        @empty {
          <li class="empty">No criteria yet. Add one above.</li>
        }
      </ul>
    </section>
  `,
  styles: [`
    .manager-panel { padding: 12px; }
    h2 { margin-bottom: 8px; font-size: 1rem; font-weight: 600; }
    .add-row { display: flex; gap: 6px; margin-bottom: 10px; flex-wrap: wrap; }
    .add-row input { flex: 1; min-width: 120px; padding: 4px 6px; }
    .add-row select { padding: 4px; }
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
export class CriteriaManagerComponent {
  private svc = inject(MatrixStateService);
  criteria = () => this.svc['_state$'].value.criteria;

  newLabel = '';
  newType: CellType = 'text';

  add() {
    const label = this.newLabel.trim();
    if (!label) return;
    this.svc.addCriterion(label, this.newType);
    this.newLabel = '';
    this.newType = 'text';
  }

  rename(c: Criterion) {
    this.svc.renameCriterion(c.id, c.label);
  }

  setType(c: Criterion, type: CellType) {
    this.svc.setCriterionType(c.id, type);
  }

  move(from: number, to: number) {
    this.svc.moveCriterion(from, to);
  }

  delete(id: string) {
    this.svc.deleteCriterion(id);
  }
}
