import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AddNormalBillComponent } from './add-normal-bill.component';

describe('AddNormalBillComponent', () => {
  let component: AddNormalBillComponent;
  let fixture: ComponentFixture<AddNormalBillComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [AddNormalBillComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(AddNormalBillComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
