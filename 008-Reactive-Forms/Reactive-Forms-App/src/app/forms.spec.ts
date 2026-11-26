import { TestBed } from '@angular/core/testing';
import { ChangePassword } from './change-password/change-password';
import { SignupForm } from './signup-form/signup-form';

describe('SignupForm', () => {
  beforeEach(() => vi.useFakeTimers());
  afterEach(() => vi.useRealTimers());

  it('validates the username with sync and async validators', async () => {
    const form = TestBed.createComponent(SignupForm).componentInstance;
    form.username.setValue('a b');
    expect(form.username.errors).toEqual({ cannotContainSpace: true });
    form.username.setValue('mosh');
    expect(form.username.pending).toBe(true);
    await vi.advanceTimersByTimeAsync(100);
    expect(form.username.errors).toEqual({ shouldBeUnique: true });
    form.username.setValue('newuser');
    await vi.advanceTimersByTimeAsync(100);
    expect(form.username.valid).toBe(true);
  });

  it('manages topics in a FormArray and shows a form error on submit', () => {
    const fixture = TestBed.createComponent(SignupForm);
    fixture.detectChanges();
    const el: HTMLElement = fixture.nativeElement;
    const topic = el.querySelector<HTMLInputElement>('#topic')!;
    topic.value = 'Angular';
    topic.dispatchEvent(new KeyboardEvent('keyup', { key: 'Enter' }));
    fixture.detectChanges();
    expect(fixture.componentInstance.topics.value).toEqual(['Angular']);
    el.querySelector<HTMLLIElement>('.list-group-item')!.click();
    expect(fixture.componentInstance.topics.length).toBe(0);
    el.querySelector('form')!.dispatchEvent(new Event('submit'));
    fixture.detectChanges();
    expect(el.querySelector('.form-error')).not.toBeNull();
  });
});

describe('ChangePassword', () => {
  beforeEach(() => vi.useFakeTimers());
  afterEach(() => vi.useRealTimers());

  it('checks the old password and that the new ones match', async () => {
    const form = TestBed.createComponent(ChangePassword).componentInstance.form;
    form.setValue({ oldPassword: 'wrong', newPassword: 'abc', confirmPassword: 'abd' });
    await vi.advanceTimersByTimeAsync(100);
    expect(form.controls.oldPassword.errors).toEqual({ invalidOldPassword: true });
    expect(form.errors).toEqual({ passwordsShouldMatch: true });

    form.setValue({ oldPassword: '1234', newPassword: 'abc', confirmPassword: 'abc' });
    await vi.advanceTimersByTimeAsync(100);
    expect(form.valid).toBe(true);
  });
});
