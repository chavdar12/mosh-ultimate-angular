import { Component } from '@angular/core';
import { Course } from './course/course';
import { Favorite } from './favorite/favorite';

@Component({
  selector: 'app-root',
  imports: [Course, Favorite],
  template: `<app-course /> <app-favorite />`,
})
export class App {}
