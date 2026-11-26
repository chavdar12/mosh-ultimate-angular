import { EMPTY, of, throwError } from 'rxjs';
import { Todo, TodoService } from './todo.service';
import { TodosComponent } from './todos';

describe('TodosComponent', () => {
  const service = {
    getTodos: vi.fn(() => of<Todo[]>([])),
    add: vi.fn(() => EMPTY),
    delete: vi.fn(() => EMPTY),
  };
  let component: TodosComponent;

  beforeEach(() => {
    vi.clearAllMocks();
    component = new TodosComponent(service as unknown as TodoService);
  });

  it('loads todos from the server on init', () => {
    service.getTodos.mockReturnValue(of([{ id: 1, title: 'a' }]));
    component.ngOnInit();
    expect(component.todos.length).toBe(1);
  });

  it('calls the server to save a new todo', () => {
    component.add();
    expect(service.add).toHaveBeenCalled();
  });

  it('adds the todo the server returns', () => {
    service.add.mockReturnValue(of({ id: 1, title: 'a' }) as never);
    component.add();
    expect(component.todos).toEqual([{ id: 1, title: 'a' }]);
  });

  it('shows the server error when adding fails', () => {
    service.add.mockReturnValue(throwError(() => 'error from the server'));
    component.add();
    expect(component.message).toBe('error from the server');
  });

  it('deletes only when the user confirms', () => {
    const confirmSpy = vi.spyOn(window, 'confirm').mockReturnValue(true);
    component.delete(1);
    expect(service.delete).toHaveBeenCalledWith(1);
    confirmSpy.mockReturnValue(false);
    component.delete(2);
    expect(service.delete).toHaveBeenCalledTimes(1);
    confirmSpy.mockRestore();
  });
});
