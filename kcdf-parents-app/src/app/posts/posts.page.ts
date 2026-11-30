import { Component, OnInit, inject, signal } from '@angular/core';
import { DatePipe } from '@angular/common';
import { RouterLink } from '@angular/router';
import {
  IonCard,
  IonCardContent,
  IonContent,
  IonIcon,
  IonSpinner,
} from '@ionic/angular/standalone';
import { MemberApiService } from '../core/member-api.service';
import { PostExcerptComponent } from './post-excerpt.component';
import { MemberPost } from '../core/member-models';

@Component({
  selector: 'app-posts',
  templateUrl: './posts.page.html',
  styleUrl: './posts.page.scss',
  imports: [DatePipe, RouterLink, IonCard, IonCardContent, IonContent, IonSpinner, PostExcerptComponent],
})
export class PostsPage implements OnInit {
  private readonly api = inject(MemberApiService);
  readonly posts = signal<MemberPost[]>([]);
  readonly loading = signal(true);
  readonly error = signal('');

  ngOnInit(): void {
    this.api.getMemberPosts().subscribe({
      next: (posts) => {
        this.posts.set(posts);
        this.loading.set(false);
      },
      error: () => {
        this.error.set('Posts could not be loaded. Please try again later.');
        this.loading.set(false);
      },
    });
  }
}
