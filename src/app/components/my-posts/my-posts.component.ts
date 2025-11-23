// src/app/components/my-posts/my-posts.component.ts
import { Component, OnInit } from '@angular/core';
import { PostService } from '../../services/post.service';

@Component({
  selector: 'app-my-posts',
  templateUrl: './my-posts.component.html',
  styleUrls: ['./my-posts.component.css']
})
export class MyPostsComponent implements OnInit {
  posts: any[] = [];
  error = '';

  constructor(private postService: PostService) {}

  ngOnInit(): void {
    this.loadMyPosts();
  }

  loadMyPosts() {
    this.postService.getMyPosts().subscribe({
      next: (res: any) => this.posts = res,
      error: (err) => {
        console.error('Failed to load my posts', err);
        this.error = 'Failed to load my posts';
      }
    });
  }

  deletePost(post: any) {
    if (!confirm('Are you sure you want to delete this post?')) return;

    this.postService.delete(post.id).subscribe({
      next: () => {
        this.posts = this.posts.filter(p => p.id !== post.id);
      },
      error: (err) => {
        console.error('Failed to delete post', err);
        this.error =
          err?.error?.error ||
          err?.error?.message ||
          'Failed to delete post';
      }
    });
  }
}
