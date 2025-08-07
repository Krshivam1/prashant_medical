import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AddGstBillComponent } from './add-gst-bill.component';

describe('AddGstBillComponent', () => {
  let component: AddGstBillComponent;
  let fixture: ComponentFixture<AddGstBillComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [AddGstBillComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(AddGstBillComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
