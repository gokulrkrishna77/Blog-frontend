import { TestBed } from '@angular/core/testing';
import { Router } from '@angular/router';
import { AuthGuard } from './auth.guard';
import { AuthService } from '../services/auth.service';

describe('AuthGuard', () => {
  let guard: AuthGuard;
  let authServiceStub: Partial<AuthService>;
  let routerSpy: Partial<Router>;

  beforeEach(() => {
    authServiceStub = { isLoggedIn: () => false };
    routerSpy = { navigate: jasmine.createSpy('navigate') };

    TestBed.configureTestingModule({
      providers: [
        AuthGuard,
        { provide: AuthService, useValue: authServiceStub },
        { provide: Router, useValue: routerSpy }
      ]
    });

    guard = TestBed.inject(AuthGuard);
  });

  it('should redirect to /login when not logged in', () => {
    expect(guard.canActivate()).toBeFalse();
    expect(routerSpy.navigate).toHaveBeenCalledWith(['/login']);
  });

  it('should allow when logged in', () => {
    (authServiceStub.isLoggedIn as any) = () => true;
    expect(guard.canActivate()).toBeTrue();
  });
});
