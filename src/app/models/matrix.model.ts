export type CellType = 'text' | 'number' | 'boolean';

export interface Criterion {
  id: string;
  label: string;
  type: CellType;
}

export interface Item {
  id: string;
  label: string;
  cells: Record<string, string>; // criterionId -> value
}

export interface MatrixState {
  criteria: Criterion[];
  items: Item[];
  orientation: 'items-as-rows' | 'items-as-columns';
}

export const DEFAULT_STATE: MatrixState = {
  criteria: [],
  items: [],
  orientation: 'items-as-rows',
};
