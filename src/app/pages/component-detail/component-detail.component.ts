import { AsyncPipe } from '@angular/common';
import { Component, inject, Input, OnInit } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { MatTabsModule } from '@angular/material/tabs';
import { Router } from '@angular/router';
import { Observable } from 'rxjs';
import { MealDetails } from '../../models/meal.model';
import { ApiService } from '../../services/api.service';

@Component({
  selector: 'app-component-detail',
  imports: [
    AsyncPipe,
    MatProgressSpinnerModule,
    MatButtonModule,
    MatIconModule,
    MatTabsModule,
  ],
  templateUrl: './component-detail.component.html',
  styleUrl: './component-detail.component.scss',
})
export class ComponentDetailComponent implements OnInit {
  @Input({ required: true }) id!: string;

  apiService = inject(ApiService);
  router = inject(Router);

  meal$!: Observable<MealDetails | null>;

  details: boolean = false;

  ngOnInit(): void {
    this.loadMealDetails();
  }

  loadMealDetails() {
    this.meal$ = this.apiService.getMealById(this.id);
  }

  returnHome() {
    this.router.navigateByUrl('/meals');
  }

  showDetails() {
    this.details = true;
  }

  hideDetails() {
    this.details = false;
  }
}
