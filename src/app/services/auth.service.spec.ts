import { TestBed } from '@angular/core/testing';
import { HttpClientTestingModule, HttpTestingController } from '@angular/common/http/testing';
import { AuthService } from './auth.service';
import { environment } from '../../environments/environment';

describe('AuthService', () => {
  let service: AuthService;
  let httpMock: HttpTestingController;
  const api = `${environment.apiUrl}/auth`;

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [HttpClientTestingModule],
      providers: [AuthService]
    });

    service = TestBed.inject(AuthService);
    httpMock = TestBed.inject(HttpTestingController);
    localStorage.clear();
  });

  afterEach(() => httpMock.verify());

  it('should register', () => {
    const payload = { username: 'a', email: 'a@a.com', password: 'p' };
    service.register(payload).subscribe();
    const req = httpMock.expectOne(`${api}/register`);
    expect(req.request.method).toBe('POST');
    req.flush({});
  });

  it('should login and store token', () => {
    const payload = { username: 'u', password: 'p' };
    const mockRes = { token: 'abc', user: { id: 1, username: 'u' } };

    service.login(payload).subscribe(res => {
      expect(localStorage.getItem('token')).toBe('abc');
      expect(JSON.parse(localStorage.getItem('user') || '{}').username).toBe('u');
    });

    const req = httpMock.expectOne(`${api}/login`);
    expect(req.request.method).toBe('POST');
    req.flush(mockRes);
  });
});
