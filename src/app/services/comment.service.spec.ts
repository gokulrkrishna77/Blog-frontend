import { TestBed } from '@angular/core/testing';
import { HttpClientTestingModule, HttpTestingController } from '@angular/common/http/testing';
import { CommentService } from './comment.service';
import { environment } from '../../environments/environment';


describe('CommentService', () => {
  let service: CommentService;
  let httpMock: HttpTestingController;
  const url = `${environment.apiUrl}/comments`;

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [HttpClientTestingModule],
      providers: [CommentService]
    });
    service = TestBed.inject(CommentService);
    httpMock = TestBed.inject(HttpTestingController);
  });

  afterEach(() => httpMock.verify());

  it('should get comments for a post', () => {
    service.getByPost(1).subscribe();
    const req = httpMock.expectOne(`${url}/post/1`);
    expect(req.request.method).toBe('GET');
    req.flush([]);
  });

  it('should add comment to post', () => {
    service.addToPost(1, 'hi').subscribe();
    const req = httpMock.expectOne(`${url}/post/1`);
    expect(req.request.method).toBe('POST');
    req.flush({});
  });
});
