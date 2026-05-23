import { animate, style, transition, trigger } from '@angular/animations';
import { Component, inject, Input } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { Router } from '@angular/router';
import { Meal } from '../../models/meal.model';

@Component({
  selector: 'app-card',
  imports: [MatCardModule, MatButtonModule],
  templateUrl: './card.component.html',
  styleUrl: './card.component.scss',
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
export class CardComponent {
  @Input({ required: true }) meal!: Meal;

  router = inject(Router);

  viewDetails() {
    this.router.navigateByUrl(`meals/${this.meal.idMeal}`);
  }
}
