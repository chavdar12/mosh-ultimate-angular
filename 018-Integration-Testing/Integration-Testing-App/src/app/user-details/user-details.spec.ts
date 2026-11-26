import { TestBed } from '@angular/core/testing';
import { ActivatedRoute, Router, convertToParamMap } from '@angular/router';
import { Subject } from 'rxjs';
import { UserDetails } from './user-details';

describe('UserDetails (with router dependencies)', () => {
  const params = new Subject<ReturnType<typeof convertToParamMap>>();
  const navigate = vi.fn();

  beforeEach(() => {
    navigate.mockReset();
    TestBed.configureTestingModule({
      providers: [
        { provide: Router, useValue: { navigate } },
        { provide: ActivatedRoute, useValue: { paramMap: params } },
      ],
    });
  });

  it('redirects to users after saving', () => {
    const fixture = TestBed.createComponent(UserDetails);
    fixture.componentInstance.save();
    expect(navigate).toHaveBeenCalledWith(['users']);
  });

  it('shows the user from the route, and redirects invalid ids to not-found', () => {
    const fixture = TestBed.createComponent(UserDetails);
    fixture.detectChanges();
    params.next(convertToParamMap({ id: '5' }));
    fixture.detectChanges();
    expect(fixture.nativeElement.querySelector('.user').textContent).toBe('User 5');
    params.next(convertToParamMap({ id: '0' }));
    expect(navigate).toHaveBeenCalledWith(['not-found']);
  });
});
