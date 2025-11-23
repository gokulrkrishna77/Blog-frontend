// src/app/components/post-detail/post-detail.component.ts
import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { PostService } from '../../services/post.service';

@Component({
  selector: 'app-post-detail',
  templateUrl: './post-detail.component.html',
  styleUrls: ['./post-detail.component.css']
})
export class PostDetailComponent implements OnInit {
  post: any;
  currentUser: any;

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private postService: PostService
  ) {}

  ngOnInit(): void {
    const userStr = localStorage.getItem('user');
    this.currentUser = userStr ? JSON.parse(userStr) : null;

    const id = Number(this.route.snapshot.paramMap.get('id'));
    this.postService.getById(id).subscribe({
      next: (res: any) => this.post = res
    });
  }

  isOwner(): boolean {
    if (!this.currentUser || !this.post) return false;
    if (this.post.authorId && this.currentUser.id) {
      return this.post.authorId === this.currentUser.id;
    }
    if (this.post.author && this.post.author.id && this.currentUser.id) {
      return this.post.author.id === this.currentUser.id;
    }
    return false;
  }

  deletePost() {
    if (!this.post) return;
    if (!confirm('Are you sure you want to delete this post?')) return;

    this.postService.delete(this.post.id).subscribe({
      next: () => this.router.navigate(['/home']),
      error: (err) => console.error('Failed to delete post', err)
    });
  }
}
