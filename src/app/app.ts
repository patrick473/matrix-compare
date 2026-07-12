import { Component, ViewChild, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { CriteriaManagerComponent } from './components/criteria-manager/criteria-manager.component';
import { ItemManagerComponent } from './components/item-manager/item-manager.component';
import { ComparisonMatrixComponent } from './components/comparison-matrix/comparison-matrix.component';
import { ResetDialogComponent } from './components/reset-dialog/reset-dialog.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [
    CommonModule,
    CriteriaManagerComponent,
    ItemManagerComponent,
    ComparisonMatrixComponent,
    ResetDialogComponent,
  ],
  templateUrl: './app.html',
  styleUrl: './app.scss',
})
export class App {
  @ViewChild(ResetDialogComponent) resetDialog!: ResetDialogComponent;

  sidebarOpen = signal(false);

  openReset() {
    this.resetDialog.show();
  }

  toggleSidebar() {
    this.sidebarOpen.update(v => !v);
  }

  closeSidebar() {
    this.sidebarOpen.set(false);
  }
}
