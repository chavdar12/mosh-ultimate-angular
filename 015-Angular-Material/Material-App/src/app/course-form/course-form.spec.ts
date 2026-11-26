import { TestbedHarnessEnvironment } from '@angular/cdk/testing/testbed';
import { TestBed } from '@angular/core/testing';
import { MATERIAL_ANIMATIONS, provideNativeDateAdapter } from '@angular/material/core';
import { MatButtonHarness } from '@angular/material/button/testing';
import { MatDialogHarness } from '@angular/material/dialog/testing';
import { MatInputHarness } from '@angular/material/input/testing';
import { MatSelectHarness } from '@angular/material/select/testing';
import { MatTabGroupHarness } from '@angular/material/tabs/testing';
import { CourseForm } from './course-form';

describe('CourseForm (Material)', () => {
  beforeEach(() =>
    TestBed.configureTestingModule({
      // jsdom never finishes CSS animations, so dialogs would never report closing
      providers: [
        provideNativeDateAdapter(),
        { provide: MATERIAL_ANIMATIONS, useValue: { animationsDisabled: true } },
      ],
    }),
  );

  async function setup() {
    const fixture = TestBed.createComponent(CourseForm);
    fixture.detectChanges();
    return {
      fixture,
      loader: TestbedHarnessEnvironment.loader(fixture),
      root: TestbedHarnessEnvironment.documentRootLoader(fixture),
    };
  }

  it('enables Create only for a valid course', async () => {
    const { fixture, loader } = await setup();
    const create = await loader.getHarness(MatButtonHarness.with({ text: 'Create' }));
    expect(await create.isDisabled()).toBe(true);

    await (await loader.getHarness(MatInputHarness)).setValue('Angular');
    const select = await loader.getHarness(MatSelectHarness);
    await select.open();
    await select.clickOptions({ text: 'Advanced' });
    expect(fixture.componentInstance.form.value.category).toBe(3);
    expect(await create.isDisabled()).toBe(false);
  });

  it('opens a dialog with data and reports its result', async () => {
    const { fixture, loader, root } = await setup();
    expect(await (await loader.getHarness(MatTabGroupHarness)).getTabs()).toHaveLength(2);
    fixture.componentInstance.openDialog();
    const dialog = await root.getHarness(MatDialogHarness);
    expect(await dialog.getContentText()).toContain('Course id: 1');
    await (await root.getHarness(MatButtonHarness.with({ text: 'Save' }))).click();
    await fixture.whenStable();
    expect(fixture.componentInstance.dialogResult()).toBe('Dialog result: saved');
  });
});
