import { HttpClient } from '@angular/common/http';
import { Component } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { ApiService } from '../../service/api.service';
import { environment } from '../../../environment/environment';
import { ToastrService } from 'ngx-toastr';

@Component({
  selector: 'app-login',
  templateUrl: './login.component.html',
  styleUrl: './login.component.css'
})
export class LoginComponent {

  hidePassword: boolean = true;
  loginForm: FormGroup;

  constructor(private http: HttpClient, private fb: FormBuilder, private router: Router, private service: ApiService, private toastr: ToastrService) {
    this.loginForm = this.fb.group({
      username: ['', Validators.required],
      password: ['', Validators.required]
    })
  }
  async login() {
    this.router.navigate(['/dashboard']);
    // if (this.loginForm.invalid) {
    //   this.toastr.error('Please fill all the required fields.');
    //   return;
    // }

    // try {
    //   const res: any = await this.service.login(this.loginForm.value).toPromise();

    //   if (res.success) {
    //     localStorage.setItem('userData', JSON.stringify(res.user));
    //     localStorage.setItem('token', res.tokens.access.token);
    //     localStorage.setItem('refreshToken', res.tokens.refresh.token);

    //     this.toastr.success('Login Successfully');
    //     this.router.navigate(['/dashboard/home']);
    //   } else {
    //     this.toastr.error('Login failed.');
    //   }
    // } catch (error) {
    //   this.toastr.error('Invalid Username or Password');
    // }
  }

  togglePasswordVisibility(): void {
    this.hidePassword = !this.hidePassword;
  }
}
