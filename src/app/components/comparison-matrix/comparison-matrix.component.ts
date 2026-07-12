import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { MatrixStateService } from '../../services/matrix-state.service';
import { MatrixState } from '../../models/matrix.model';

@Component({
  selector: 'app-comparison-matrix',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './comparison-matrix.component.html',
  styleUrls: ['./comparison-matrix.component.scss'],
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
