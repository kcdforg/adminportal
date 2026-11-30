import { Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import {
  IonCard,
  IonCardContent,
  IonContent,
  IonIcon,
} from '@ionic/angular/standalone';
import { MemberApiService } from '../core/member-api.service';
import { ParentGroup } from '../core/member-models';

type DisplayGroup = ParentGroup & { name: string; categoryName: string; icon: string; color: string };
type GroupCategory = { name: string; groups: DisplayGroup[] };

@Component({
  selector: 'app-groups',
  templateUrl: './groups.page.html',
  styleUrl: './groups.page.scss',
  imports: [CommonModule, RouterLink, IonCard, IonCardContent, IonContent, IonIcon],
})
export class GroupsPage implements OnInit {
  private readonly api = inject(MemberApiService);
  groups: DisplayGroup[] = [];
  groupCategories: GroupCategory[] = [];
  loading = true;
  error = '';

  ngOnInit(): void {
    this.api.getGroups().subscribe({
      next: (groups) => {
        this.groups = groups.map((group) => ({
          ...group,
          name: group.display_name || group.group_name,
          categoryName: group.category?.category_name?.trim() || 'Community',
          icon: 'people-outline',
          color: 'sage',
        }));
        this.groupCategories = this.organizeByCategory(this.groups);
        this.loading = false;
      },
      error: () => {
        this.error = 'Groups could not be loaded. Please try again later.';
        this.loading = false;
      },
    });
  }

  organizeByCategory(groups: DisplayGroup[]): GroupCategory[] {
    const categories = new Map<string, GroupCategory>();
    for (const group of groups) {
      const name = group.categoryName || 'Community';
      const key = name.toLocaleLowerCase();
      const category = categories.get(key);
      if (category) {
        category.groups.push(group);
      } else {
        categories.set(key, { name, groups: [group] });
      }
    }
    return [...categories.values()];
  }
}
