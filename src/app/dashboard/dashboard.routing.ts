import { Routes } from "@angular/router";
import { CommonModule } from "@angular/common";
import { DashboardComponent } from "./dashboard.component";
import { AddGstBillComponent } from "../billing/add-gst-bill/add-gst-bill.component";
import { ViewGstBillComponent } from "../billing/view-gst-bill/view-gst-bill.component";
import { AddNormalBillComponent } from "../billing/add-normal-bill/add-normal-bill.component";
import { ViewNormalBillComponent } from "../billing/view-normal-bill/view-normal-bill.component";
import { AddClientComponent } from "../client/add-client/add-client.component";
import { ViewClientComponent } from "../client/view-client/view-client.component";
import { AddMedicineComponent } from "../stocks/add-medicine/add-medicine.component";
import { ViewMedicineComponent } from "../stocks/view-medicine/view-medicine.component";


export const DashboardRoutes: Routes = [
  { path: "add-gst-bill", component: AddGstBillComponent, },
  { path: "view-gst-bill", component: ViewGstBillComponent, },
  { path: "add-normal-bill", component: AddNormalBillComponent, },
  { path: "view-normal-bill", component: ViewNormalBillComponent, },

  { path: "add-client", component: AddClientComponent, },
  { path: "view-client", component: ViewClientComponent, },
  { path: "edit-client", component: AddClientComponent, },

  { path: "add-medi", component: AddMedicineComponent, },
  { path: "view-medi", component: ViewMedicineComponent, },
  { path: "edit-medi", component: AddMedicineComponent, },



];

