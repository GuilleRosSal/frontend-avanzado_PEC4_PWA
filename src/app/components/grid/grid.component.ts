import { animate, style, transition, trigger } from '@angular/animations';
import { Component, inject, Input } from '@angular/core';
import { MatTableModule } from '@angular/material/table';
import { Router } from '@angular/router';
import { Meal } from '../../models/meal.model';

@Component({
  selector: 'app-grid',
  imports: [MatTableModule],
  templateUrl: './grid.component.html',
  styleUrl: './grid.component.scss',
  animations: [
    trigger('growIn', [
      transition(':enter', [
        style({ opacity: 0, transform: 'scale(0.9) translateY(20px)' }),
        animate(
          '300ms ease-out',
          style({ opacity: 1, transform: 'scale(1) translateY(0)' }),
        ),
      ]),
    ]),
  ],
})
export class GridComponent {
  @Input({ required: true }) meals!: Meal[];

  router = inject(Router);

  displayedColumns: string[] = ['image', 'name', 'area', 'country'];

  viewDetails(mealId: string) {
    this.router.navigateByUrl(`meals/${mealId}`);
  }
}
