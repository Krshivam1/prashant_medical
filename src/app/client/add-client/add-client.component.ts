import { Component } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { ApiService } from '../../service/api.service';

@Component({
  selector: 'app-add-client',
  templateUrl: './add-client.component.html',
  styleUrls: ['./add-client.component.css'],
})
export class AddClientComponent {
  addClientForm: FormGroup;

  constructor(private fb: FormBuilder, private apiService: ApiService) {
    this.addClientForm = this.fb.group({
      DL_no: ['', [Validators.required, Validators.minLength(5)]],
      mobile_no: ['', [Validators.required, Validators.pattern('^[0-9]{10}$')]],
      name: ['', [Validators.required]],
      address: ['', [Validators.required]],
      GST_no: ['', [Validators.pattern('^[0-9]{15}$')]], // Optional validation for GST
      PAN_no: ['', [Validators.pattern('^[A-Z]{5}[0-9]{4}[A-Z]{1}$')]], // Optional validation for PAN
      status: ['', Validators.required],
    });
  }

  onSubmit() {
    if (this.addClientForm.valid) {
      console.log('Form Data:', this.addClientForm.value);
      this.apiService.addClient(this.addClientForm.value).subscribe(data => {
        console.log(data);
      }
      );
    } else {
      console.log('Form is invalid.');
    }
  }
}
