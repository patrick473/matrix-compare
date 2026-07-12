import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { MatrixStateService } from '../../services/matrix-state.service';
import { Criterion, CellType } from '../../models/matrix.model';

@Component({
  selector: 'app-criteria-manager',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './criteria-manager.component.html',
  styleUrls: ['./criteria-manager.component.scss'],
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
