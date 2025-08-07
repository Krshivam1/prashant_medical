import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ViewGstBillComponent } from './view-gst-bill.component';

describe('ViewGstBillComponent', () => {
  let component: ViewGstBillComponent;
  let fixture: ComponentFixture<ViewGstBillComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ViewGstBillComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ViewGstBillComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
