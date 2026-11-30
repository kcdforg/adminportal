import { Component, OnInit, inject, signal } from '@angular/core';
import { DatePipe } from '@angular/common';
import { PostExcerptComponent } from '../posts/post-excerpt.component';
import { RouterLink } from '@angular/router';
import {
  IonButton,
  IonCard,
  IonCardContent,
  IonContent,
  IonIcon,
} from '@ionic/angular/standalone';
import { MemberApiService } from '../core/member-api.service';
import { MemberPost } from '../core/member-models';
import { MemberSessionStore } from '../core/member-session.store';

@Component({
  selector: 'app-home',
  templateUrl: 'home.page.html',
  styleUrls: ['home.page.scss'],
  imports: [DatePipe, PostExcerptComponent, RouterLink, IonButton, IonCard, IonCardContent, IonContent, IonIcon],
})
export class HomePage implements OnInit {
  private readonly api = inject(MemberApiService);
  readonly session = inject(MemberSessionStore);
  readonly posts = signal<MemberPost[]>([]);
  readonly error = signal('');

  ngOnInit(): void {
    this.api.getMemberPosts().subscribe({
      next: (posts) => this.posts.set(posts.slice(0, 3)),
      error: () => this.error.set('Recent posts could not be loaded. Please try again later.'),
    });
  }
}
