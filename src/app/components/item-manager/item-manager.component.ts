import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { MatrixStateService } from '../../services/matrix-state.service';
import { Item } from '../../models/matrix.model';

@Component({
  selector: 'app-item-manager',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './item-manager.component.html',
  styleUrls: ['./item-manager.component.scss'],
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
