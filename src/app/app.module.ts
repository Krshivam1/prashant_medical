import { NgModule } from '@angular/core';
import { BrowserModule, provideClientHydration } from '@angular/platform-browser';

import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { LoginComponent } from './Common/login/login.component';
import { DashboardComponent } from './dashboard/dashboard.component';
import { FooterComponent } from './Common/footer/footer.component';
import { HeaderComponent } from './Common/header/header.component';
import { SideNavComponent } from './Common/side-nav/side-nav.component';

import { provideHttpClient, withFetch } from '@angular/common/http';
import { ReactiveFormsModule, FormsModule } from '@angular/forms';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import { ToastrModule } from 'ngx-toastr';

import { DropdownModule } from 'primeng/dropdown';


import { MultiSelectModule } from 'primeng/multiselect';

import { GalleriaModule } from 'primeng/galleria';
import { HomeComponent } from './home/home.component';
import { ChartModule } from 'primeng/chart';
import { NgxMagnifierModule } from 'ngx-magnifier';
import { NgxImageZoomModule } from 'ngx-image-zoom';

import { SafePipe } from './safe.pipe';

import { CanDeactivateGuard } from './can-deactivate.guard';
import { ImageCropperComponent } from 'ngx-image-cropper';
import { AddNormalBillComponent } from './billing/add-normal-bill/add-normal-bill.component';
import { ViewNormalBillComponent } from './billing/view-normal-bill/view-normal-bill.component';
import { ViewGstBillComponent } from './billing/view-gst-bill/view-gst-bill.component';
import { AddGstBillComponent } from './billing/add-gst-bill/add-gst-bill.component';
import { AddMedicineComponent } from './stocks/add-medicine/add-medicine.component';
import { ViewMedicineComponent } from './stocks/view-medicine/view-medicine.component';
import { AddClientComponent } from './client/add-client/add-client.component';
import { ViewClientComponent } from './client/view-client/view-client.component';
import { provideAnimationsAsync as provideAnimationsAsync_alias } from '@angular/platform-browser/animations/async';
import { MatAutocompleteModule } from '@angular/material/autocomplete';


@NgModule({
  declarations: [
    AppComponent,
    LoginComponent,
    DashboardComponent,
    HeaderComponent,
    SideNavComponent,
    FooterComponent,
    HomeComponent,
    SafePipe,
    AddNormalBillComponent,
    ViewNormalBillComponent,
    ViewGstBillComponent,
    AddGstBillComponent,
    AddMedicineComponent,
    ViewMedicineComponent,
    AddClientComponent,
    ViewClientComponent,
  ],
  imports: [
    BrowserModule,
    NgxMagnifierModule,
    NgxImageZoomModule,
    ImageCropperComponent,
    BrowserAnimationsModule,
    AppRoutingModule,
    ReactiveFormsModule,
    FormsModule,
    DropdownModule,
    MultiSelectModule,
    GalleriaModule,
    ChartModule,
    ToastrModule.forRoot({
      timeOut: 1500,
      positionClass: 'toast-top-right',
      preventDuplicates: true,
      progressBar: true,
      easing: 'ease-out'
    }),
    ImageCropperComponent,
    MatAutocompleteModule
  ],
  providers: [
    provideHttpClient(withFetch()),
    provideClientHydration(),
    // provideAnimationsAsync()
    CanDeactivateGuard,
    provideAnimationsAsync_alias(),
  ],
  bootstrap: [AppComponent]
})
export class AppModule { }
function provideAnimationsAsync(): import("@angular/core").Provider | import("@angular/core").EnvironmentProviders {
  throw new Error('Function not implemented.');
}

