import { AsyncPipe } from '@angular/common';
import { Component, inject, OnInit } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { Observable } from 'rxjs';
import { CardComponent } from '../../components/card/card.component';
import { GridComponent } from '../../components/grid/grid.component';
import { Meal } from '../../models/meal.model';
import { ApiService } from '../../services/api.service';

@Component({
  selector: 'app-component-list',
  imports: [
    CardComponent,
    GridComponent,
    AsyncPipe,
    MatButtonModule,
    MatIconModule,
    MatProgressSpinnerModule,
  ],
  templateUrl: './component-list.component.html',
  styleUrl: './component-list.component.scss',
})
export class ComponentListComponent implements OnInit {
  apiService = inject(ApiService);

  meals$!: Observable<Meal[]>;

  cardView: boolean = true;

  ngOnInit(): void {
    this.loadMeals();
  }

  loadMeals() {
    this.meals$ = this.apiService.getMeals();
  }

  useCardView() {
    this.cardView = true;
  }

  useTableView() {
    this.cardView = false;
  }
}
