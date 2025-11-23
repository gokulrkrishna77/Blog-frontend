import { Component } from '@angular/core';
import { PostService } from '../../services/post.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-create-post',
  templateUrl: './create-post.component.html',
  styleUrls: ['./create-post.component.css']
})
export class CreatePostComponent {
  model = { title: '', content: '' };
  error = '';

  constructor(private postService: PostService, private router: Router) {}

  submit() {
    this.postService.create(this.model).subscribe({
      // ✅ go to /home (or /my-posts if you prefer)
      next: () => this.router.navigate(['/home']),
      error: (err) => {
        this.error =
          err?.error?.error ||
          err?.error?.message ||
          'Failed to create post';
      }
    });
  }
}
