import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
// import { DashboardComponent } from './Dashboard/dashboard/dashboard.component';
import { CommonModule } from '@angular/common';
import { BrowserModule } from '@angular/platform-browser';
// import { AuthGuard } from './auth.guard';
import { LoginComponent } from './Common/login/login.component';
import { DashboardComponent } from './dashboard/dashboard.component';
import { CanDeactivateGuard } from './can-deactivate.guard';


const routes: Routes = [
  { path: '', component: LoginComponent },
  { path: 'login', component: LoginComponent },
  {
    path: 'dashboard',
    component: DashboardComponent,
    // canActivate: [AuthGuard], // Apply the route guard to the parent route
    // canActivateChild: [AuthGuard],
    children: [{
      path: '',
      loadChildren: () => import('./dashboard/dashboard.module').then(m => m.DashboardModule)
    }], canDeactivate: [CanDeactivateGuard],
  },


];

@NgModule({
  imports: [
    CommonModule,
    BrowserModule,
    RouterModule.forRoot(routes, {
      useHash: true
    })],
  exports: [
    RouterModule
  ]

})
export class AppRoutingModule { }
