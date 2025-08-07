import { Component } from '@angular/core';
import { FormGroup, FormBuilder, Validators } from '@angular/forms';

@Component({
  selector: 'app-add-medicine',
  templateUrl: './add-medicine.component.html',
  styleUrl: './add-medicine.component.css'
})
export class AddMedicineComponent {
addMedicineForm!: FormGroup;

  constructor(private fb: FormBuilder) {}

  ngOnInit(): void {
    this.addMedicineForm = this.fb.group({
      name: ['', Validators.required],
      MRP: ['', Validators.required],
      manufacturer_name: [''],
      type: [''],
      pack_size_label: [''],
      short_composition1: [''],
      short_composition2: [''],
      QTY: [''],
      batch_no: [''],
      HSN_Code: [''],
      GST: [''],
      Is_discontinued: ['N', Validators.required],
      status: ['Y', Validators.required]
    });
  }
 onSubmit() {
    if (this.addMedicineForm.valid) {
      // Submit logic here
      console.log(this.addMedicineForm.value);
    } else {
      this.addMedicineForm.markAllAsTouched();
    }
  }
}