import { provideHttpClient } from '@angular/common/http';
import { TestBed } from '@angular/core/testing';
import { TodoService } from './todo.service';
import { Todos } from './todos';

describe('Todos (with a service dependency)', () => {
  beforeEach(() => TestBed.configureTestingModule({ providers: [provideHttpClient()] }));

  it('loads todos from the server', async () => {
    const service = TestBed.inject(TodoService);
    vi.spyOn(service, 'getTodosPromise').mockResolvedValue([
      { id: 1, title: 'a' },
      { id: 2, title: 'b' },
    ]);
    const fixture = TestBed.createComponent(Todos);
    fixture.detectChanges();
    await fixture.whenStable();
    fixture.detectChanges();
    expect(fixture.nativeElement.querySelectorAll('li').length).toBe(2);
  });
});
