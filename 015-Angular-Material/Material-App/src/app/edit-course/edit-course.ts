import { Component, inject } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { MAT_DIALOG_DATA, MatDialogModule } from '@angular/material/dialog';

// Lesson code: a dialog that receives data and returns a result.
@Component({
  selector: 'app-edit-course',
  imports: [MatDialogModule, MatButtonModule],
  template: `
    <h2 mat-dialog-title>Edit Course</h2>
    <mat-dialog-content>Course id: {{ data.courseId }}</mat-dialog-content>
    <mat-dialog-actions>
      <button matButton mat-dialog-close>Cancel</button>
      <button matButton="filled" [mat-dialog-close]="'saved'">Save</button>
    </mat-dialog-actions>
  `,
})
export class EditCourse {
  protected readonly data = inject<{ courseId: number }>(MAT_DIALOG_DATA);
}
