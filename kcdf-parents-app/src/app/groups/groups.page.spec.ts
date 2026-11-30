import { TestBed } from '@angular/core/testing';
import { of } from 'rxjs';
import { MemberApiService } from '../core/member-api.service';
import { GroupsPage } from './groups.page';

describe('GroupsPage', () => {
  it('groups repeated categories and keeps missing categories in a fallback', () => {
    TestBed.configureTestingModule({
      imports: [GroupsPage],
      providers: [{ provide: MemberApiService, useValue: { getGroups: () => of([]) } }],
    });
    const page = TestBed.createComponent(GroupsPage).componentInstance;
    const groups = [
      { id: 1, categoryName: 'Parents' },
      { id: 2, categoryName: 'parents' },
      { id: 3, categoryName: '' },
    ] as Parameters<GroupsPage['organizeByCategory']>[0];

    const categories = page.organizeByCategory(groups);

    expect(categories.length).toBe(2);
    expect(categories[0].groups.length).toBe(2);
    expect(categories[1].name).toBe('Community');
    expect(categories[1].groups[0].id).toBe(3);
  });
});
