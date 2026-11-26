import { Component, inject, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MatCheckboxModule } from '@angular/material/checkbox';
import { MatChipsModule } from '@angular/material/chips';
import { MatDatepickerModule } from '@angular/material/datepicker';
import { MatDialog } from '@angular/material/dialog';
import { MatIconModule } from '@angular/material/icon';
import { MatInputModule } from '@angular/material/input';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { MatRadioModule } from '@angular/material/radio';
import { MatSelectModule } from '@angular/material/select';
import { MatTabsModule } from '@angular/material/tabs';
import { MatTooltipModule } from '@angular/material/tooltip';
import { EditCourse } from '../edit-course/edit-course';

// Exercise: the new-course form rebuilt with Material components, plus chips, tabs,
// a spinner, a tooltip and a dialog from the section's lessons.
@Component({
  selector: 'app-course-form',
  imports: [
    ReactiveFormsModule,
    MatInputModule,
    MatSelectModule,
    MatCheckboxModule,
    MatRadioModule,
    MatDatepickerModule,
    MatButtonModule,
    MatChipsModule,
    MatIconModule,
    MatTabsModule,
    MatProgressSpinnerModule,
    MatTooltipModule,
  ],
  template: `
    <mat-tab-group>
      <mat-tab label="New Course">
        <form [formGroup]="form" (ngSubmit)="save()" class="d-grid">
          <mat-form-field>
            <mat-label>Course name</mat-label>
            <input matInput formControlName="name" />
            @if (form.controls.name.hasError('required')) {
              <mat-error>Name is required.</mat-error>
            }
            @if (form.controls.name.hasError('minlength')) {
              <mat-error>Name should be at least 3 characters.</mat-error>
            }
          </mat-form-field>
          <mat-form-field>
            <mat-label>Category</mat-label>
            <mat-select formControlName="category">
              @for (c of categories; track c.id) {
                <mat-option [value]="c.id">{{ c.name }}</mat-option>
              }
            </mat-select>
          </mat-form-field>
          <mat-form-field>
            <mat-label>Start date</mat-label>
            <input matInput [matDatepicker]="picker" formControlName="startDate" />
            <mat-datepicker-toggle matIconSuffix [for]="picker" />
            <mat-datepicker #picker />
          </mat-form-field>
          <mat-radio-group formControlName="level" aria-label="Level">
            <mat-radio-button value="beginner">Beginner</mat-radio-button>
            <mat-radio-button value="advanced">Advanced</mat-radio-button>
          </mat-radio-group>
          <mat-checkbox formControlName="hasGuarantee">30-day money-back guarantee</mat-checkbox>
          <mat-chip-listbox aria-label="Topics" multiple>
            @for (topic of topics; track topic) {
              <mat-chip-option>{{ topic }}</mat-chip-option>
            }
          </mat-chip-listbox>
          <button
            matButton="filled"
            type="submit"
            [disabled]="form.invalid"
            matTooltip="Create the course"
          >
            Create
          </button>
        </form>
        @if (saving()) {
          <mat-spinner diameter="32" />
        }
        @if (saved()) {
          <p class="saved">Created {{ form.value.name }}</p>
        }
      </mat-tab>
      <mat-tab label="Edit">
        <button matButton="outlined" type="button" class="edit" (click)="openDialog()">
          <mat-icon>edit</mat-icon> Edit course 1
        </button>
        <p class="dialog-result">{{ dialogResult() }}</p>
      </mat-tab>
    </mat-tab-group>
  `,
})
export class CourseForm {
  private readonly dialog = inject(MatDialog);
  readonly form = inject(FormBuilder).nonNullable.group({
    name: ['', [Validators.required, Validators.minLength(3)]],
    category: [0, Validators.min(1)],
    startDate: [null as Date | null],
    level: ['beginner'],
    hasGuarantee: [false],
  });
  protected readonly categories = [
    { id: 1, name: 'Beginner' },
    { id: 2, name: 'Intermediate' },
    { id: 3, name: 'Advanced' },
  ];
  protected readonly topics = ['Angular', 'TypeScript', 'RxJS'];
  protected readonly saving = signal(false);
  protected readonly saved = signal(false);
  readonly dialogResult = signal('');

  save(): void {
    this.saving.set(true);
    // stands in for a server call
    setTimeout(() => {
      this.saving.set(false);
      this.saved.set(true);
    }, 300);
  }

  openDialog(): void {
    this.dialog
      .open(EditCourse, { data: { courseId: 1 } })
      .afterClosed()
      .subscribe((result) =>
        this.dialogResult.set(result ? `Dialog result: ${result}` : 'Dialog cancelled'),
      );
  }
}
