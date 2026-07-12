import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { MatrixStateService } from '../../services/matrix-state.service';
import { MatrixState } from '../../models/matrix.model';

@Component({
  selector: 'app-comparison-matrix',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    @if (state$ | async; as state) {
      <div class="matrix-wrapper">
        <div class="toolbar">
          <button (click)="toggleOrientation(state)">
            Orientation: {{ state.orientation === 'items-as-rows' ? 'Items as Rows' : 'Items as Columns' }}
          </button>
        </div>

        @if (state.criteria.length === 0 || state.items.length === 0) {
          <p class="empty-hint">Add at least one criterion and one item to see the comparison matrix.</p>
        } @else {
          <div class="table-scroll">
            @if (state.orientation === 'items-as-rows') {
              <!-- Items as rows, criteria as columns -->
              <table>
                <thead>
                  <tr>
                    <th class="corner">Item \\ Criterion</th>
                    @for (c of state.criteria; track c.id) {
                      <th>{{ c.label }}<br/><small>{{ c.type }}</small></th>
                    }
                  </tr>
                </thead>
                <tbody>
                  @for (item of state.items; track item.id) {
                    <tr>
                      <td class="row-header">{{ item.label }}</td>
                      @for (c of state.criteria; track c.id) {
                        <td>
                          @if (c.type === 'boolean') {
                            <input type="checkbox"
                              [ngModel]="item.cells[c.id] === 'true'"
                              (ngModelChange)="setCell(item.id, c.id, $event ? 'true' : 'false')" />
                          } @else {
                            <input
                              [type]="c.type === 'number' ? 'number' : 'text'"
                              [ngModel]="item.cells[c.id] ?? ''"
                              (ngModelChange)="setCell(item.id, c.id, $event)"
                              class="cell-input" />
                          }
                        </td>
                      }
                    </tr>
                  }
                </tbody>
              </table>
            } @else {
              <!-- Items as columns, criteria as rows -->
              <table>
                <thead>
                  <tr>
                    <th class="corner">Criterion \\ Item</th>
                    @for (item of state.items; track item.id) {
                      <th>{{ item.label }}</th>
                    }
                  </tr>
                </thead>
                <tbody>
                  @for (c of state.criteria; track c.id) {
                    <tr>
                      <td class="row-header">{{ c.label }}<br/><small>{{ c.type }}</small></td>
                      @for (item of state.items; track item.id) {
                        <td>
                          @if (c.type === 'boolean') {
                            <input type="checkbox"
                              [ngModel]="item.cells[c.id] === 'true'"
                              (ngModelChange)="setCell(item.id, c.id, $event ? 'true' : 'false')" />
                          } @else {
                            <input
                              [type]="c.type === 'number' ? 'number' : 'text'"
                              [ngModel]="item.cells[c.id] ?? ''"
                              (ngModelChange)="setCell(item.id, c.id, $event)"
                              class="cell-input" />
                          }
                        </td>
                      }
                    </tr>
                  }
                </tbody>
              </table>
            }
          </div>
        }
      </div>
    }
  `,
  styles: [`
    .matrix-wrapper { padding: 12px; }
    .toolbar { margin-bottom: 12px; }
    .toolbar button { padding: 6px 14px; cursor: pointer; background: #f0f0f0; border: 1px solid #ccc; border-radius: 4px; }
    .toolbar button:hover { background: #e0e0e0; }
    .table-scroll { overflow-x: auto; }
    table { border-collapse: collapse; min-width: 100%; }
    th, td { border: 1px solid #ddd; padding: 8px 12px; text-align: left; white-space: nowrap; }
    th { background: #f7f7f7; font-weight: 600; }
    th.corner { background: #eee; }
    .row-header { font-weight: 500; background: #fafafa; }
    .cell-input { width: 100%; min-width: 80px; border: none; background: transparent; padding: 2px 4px; }
    .cell-input:focus { outline: 1px solid #999; border-radius: 2px; }
    .empty-hint { color: #888; font-style: italic; padding: 20px 0; }
    small { font-weight: 400; color: #888; }
  `]
})
export class ComparisonMatrixComponent {
  private svc = inject(MatrixStateService);
  state$ = this.svc.state$;

  toggleOrientation(state: MatrixState) {
    this.svc.toggleOrientation();
  }

  setCell(itemId: string, criterionId: string, value: string) {
    this.svc.setCellValue(itemId, criterionId, value);
  }
}
