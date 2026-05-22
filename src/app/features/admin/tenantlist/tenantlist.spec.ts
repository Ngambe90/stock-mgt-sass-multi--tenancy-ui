import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Tenantlist } from './tenantlist';

describe('Tenantlist', () => {
  let component: Tenantlist;
  let fixture: ComponentFixture<Tenantlist>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Tenantlist],
    }).compileComponents();

    fixture = TestBed.createComponent(Tenantlist);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
