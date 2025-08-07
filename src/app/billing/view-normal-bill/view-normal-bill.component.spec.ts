import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ViewNormalBillComponent } from './view-normal-bill.component';

describe('ViewNormalBillComponent', () => {
  let component: ViewNormalBillComponent;
  let fixture: ComponentFixture<ViewNormalBillComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ViewNormalBillComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ViewNormalBillComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
