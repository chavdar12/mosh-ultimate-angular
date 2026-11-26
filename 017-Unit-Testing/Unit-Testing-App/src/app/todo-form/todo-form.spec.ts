import { FormBuilder } from '@angular/forms';
import { TodoFormComponent } from './todo-form';

describe('TodoFormComponent', () => {
  let component: TodoFormComponent;

  beforeEach(() => (component = new TodoFormComponent(new FormBuilder())));

  it('creates a form with name and email controls', () => {
    expect(component.form.contains('name')).toBe(true);
    expect(component.form.contains('email')).toBe(true);
  });

  it('makes name required', () => {
    const control = component.form.get('name')!;
    control.setValue('');
    expect(control.valid).toBe(false);
  });
});
