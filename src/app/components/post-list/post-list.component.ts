// src/app/components/post-list/post-list.component.ts
import { Component, OnInit } from '@angular/core';
import { PostService } from '../../services/post.service';

@Component({
  selector: 'app-post-list',
  templateUrl: './post-list.component.html',
  styleUrls: ['./post-list.component.css']
})
export class PostListComponent implements OnInit {
  posts: any[] = [];
  currentUser: any = null;
  error = '';

  constructor(private postService: PostService) {}

  ngOnInit(): void {
    const userStr = localStorage.getItem('user');
    this.currentUser = userStr ? JSON.parse(userStr) : null;

    this.loadPosts();
  }

  loadPosts() {
    this.postService.getAll().subscribe({
      next: (res: any) => this.posts = res,
      error: (err) => {
        console.error('Failed to load posts', err);
        this.error = 'Failed to load posts';
      }
    });
  }

  isOwner(post: any): boolean {
    if (!this.currentUser) return false;

    // adapt depending on your PostDto
    if (post.authorId && this.currentUser.id) {
      return post.authorId === this.currentUser.id;
    }
    if (post.author && post.author.id && this.currentUser.id) {
      return post.author.id === this.currentUser.id;
    }
    return false;
  }

  // ✅ Delete handler
  deletePost(post: any) {
    if (!confirm('Are you sure you want to delete this post?')) {
      return;
    }

    this.postService.delete(post.id).subscribe({
      next: () => {
        // remove from local list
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
