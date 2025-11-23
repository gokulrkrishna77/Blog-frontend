// src/app/components/edit-post/edit-post.component.ts
import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { PostService } from '../../services/post.service';

@Component({
  selector: 'app-edit-post',
  templateUrl: './edit-post.component.html',
  styleUrls: ['./edit-post.component.css']
})
export class EditPostComponent implements OnInit {
  id!: number;
  model = { title: '', content: '' };
  error = '';

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private postService: PostService
  ) {}

  ngOnInit(): void {
    this.id = Number(this.route.snapshot.paramMap.get('id'));

    this.postService.getById(this.id).subscribe({
      next: (post: any) => {
        this.model.title = post.title;
        this.model.content = post.content;
      },
      error: (err) => {
        console.error('Failed to load post', err);
        this.error = 'Failed to load post';
      }
    });
  }

  submit() {
    this.postService.update(this.id, this.model).subscribe({
      // ✅ after successful update, go to home or post detail
      next: () => this.router.navigate(['/home']),
      error: (err) => {
        this.error =
          err?.error?.error ||
          err?.error?.message ||
          'Failed to update post';
      }
    });
  }
}
