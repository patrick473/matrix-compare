import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';
import { MatrixState, Criterion, Item, CellType, DEFAULT_STATE } from '../models/matrix.model';

const STORAGE_KEY = 'matrix-compare-state';

function uuid(): string {
  return Math.random().toString(36).slice(2, 10) + Date.now().toString(36);
}

@Injectable({ providedIn: 'root' })
export class MatrixStateService {
  private state = this.load();
  private _state$ = new BehaviorSubject<MatrixState>(this.state);
  state$ = this._state$.asObservable();

  private load(): MatrixState {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) return JSON.parse(raw);
    } catch {}
    return { ...DEFAULT_STATE, criteria: [], items: [] };
  }

  private save(state: MatrixState) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    this._state$.next(state);
  }

  // --- Criteria ---

  addCriterion(label: string, type: CellType = 'text') {
    const criterion: Criterion = { id: uuid(), label, type };
    const s = this._state$.value;
    this.save({ ...s, criteria: [...s.criteria, criterion] });
  }

  renameCriterion(id: string, label: string) {
    const s = this._state$.value;
    this.save({ ...s, criteria: s.criteria.map(c => c.id === id ? { ...c, label } : c) });
  }

  setCriterionType(id: string, type: CellType) {
    const s = this._state$.value;
    this.save({ ...s, criteria: s.criteria.map(c => c.id === id ? { ...c, type } : c) });
  }

  deleteCriterion(id: string) {
    const s = this._state$.value;
    const criteria = s.criteria.filter(c => c.id !== id);
    const items = s.items.map(item => {
      const cells = { ...item.cells };
      delete cells[id];
      return { ...item, cells };
    });
    this.save({ ...s, criteria, items });
  }

  moveCriterion(fromIndex: number, toIndex: number) {
    const s = this._state$.value;
    const criteria = [...s.criteria];
    const [removed] = criteria.splice(fromIndex, 1);
    criteria.splice(toIndex, 0, removed);
    this.save({ ...s, criteria });
  }

  // --- Items ---

  addItem(label: string) {
    const item: Item = { id: uuid(), label, cells: {} };
    const s = this._state$.value;
    this.save({ ...s, items: [...s.items, item] });
  }

  renameItem(id: string, label: string) {
    const s = this._state$.value;
    this.save({ ...s, items: s.items.map(i => i.id === id ? { ...i, label } : i) });
  }

  deleteItem(id: string) {
    const s = this._state$.value;
    this.save({ ...s, items: s.items.filter(i => i.id !== id) });
  }

  // --- Cells ---

  setCellValue(itemId: string, criterionId: string, value: string) {
    const s = this._state$.value;
    const items = s.items.map(item =>
      item.id === itemId
        ? { ...item, cells: { ...item.cells, [criterionId]: value } }
        : item
    );
    this.save({ ...s, items });
  }

  // --- Orientation ---

  toggleOrientation() {
    const s = this._state$.value;
    const orientation = s.orientation === 'items-as-rows' ? 'items-as-columns' : 'items-as-rows';
    this.save({ ...s, orientation });
  }

  // --- Reset ---

  reset() {
    this.save({ criteria: [], items: [], orientation: 'items-as-rows' });
  }
}
