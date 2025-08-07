import { Component } from '@angular/core';
import { ApiService } from '../../service/api.service';

@Component({
  selector: 'app-add-gst-bill',
  templateUrl: './add-gst-bill.component.html',
  styleUrls: ['./add-gst-bill.component.css']
})
export class AddGstBillComponent {

  dl_no = '';
  name = '';
  mobile = '';
  address = '';

  medicine = '';
  mrp: number | null = null;
  qty: number | null = null;
  discount: number | null = null;
  gst: number | null = null;
  hsn: string = '';
  product_id = 0;

  search = '';
  client_id = 0;
  PAN_no = '';
  GST_no = '';
  dlSuggestions: any[] = [];
  medicineSuggestions: any[] = [];

  products: Array<{
    id: number;
    medicine: string;
    qty: number;
    mrp: number;
    discount: number;
    gst: number;
    hsn: string;
    gst_amount: number;
    total: number;
  }> = [];

  grandTotal = 0;

  constructor(private apiService: ApiService) {}

  fetchDlSuggestions() {
    if (this.search?.length > 2) {
      this.apiService.searchClient({ search_term: this.search }).subscribe((res: any) => {
        this.dlSuggestions = res.data.data;
      });
    } else {
      this.dlSuggestions = [];
    }
  }

  selectDl(dl: any) {
    this.dl_no = dl.DL_no;
    this.name = dl.name;
    this.mobile = dl.mobile_no;
    this.address = dl.address;
    this.client_id = dl.id;
    this.PAN_no = dl.PAN_no;
    this.GST_no = dl.GST_no;
    this.dlSuggestions = [];
  }

  fetchMedicineSuggestions() {
    if (this.medicine?.length > 2) {
      this.apiService.MediSearch({ search_term: this.medicine }).subscribe((res: any) => {
        this.medicineSuggestions = res.data.data;
      });
    } else {
      this.medicineSuggestions = [];
    }
  }

  selectMedicine(med: any) {
    this.medicine = med.name;
    this.mrp = parseFloat(med.MRP);
    this.product_id = med.id;
    this.gst = med.GST || 0;
    this.hsn = med.HSN_Code?.toString() || '';
  }

  addProduct() {
    if (!this.medicine || !this.qty || !this.mrp) {
      alert('Please enter all product details');
      return;
    }

    const discountAmt = (this.mrp * this.qty) * ((this.discount || 0) / 100);
    const baseAmount = (this.mrp * this.qty) - discountAmt;
    const gst_amount = parseFloat(((baseAmount * (this.gst || 0)) / 100).toFixed(2));
    const total = parseFloat((baseAmount + gst_amount).toFixed(2));

    this.products.push({
      id: this.product_id,
      medicine: this.medicine,
      qty: this.qty,
      mrp: this.mrp,
      discount: this.discount || 0,
      gst: this.gst || 0,
      hsn: this.hsn,
      gst_amount,
      total
    });

    console.log(this.products);

    this.calculateGrandTotal();

    // Reset fields
    this.medicine = '';
    this.qty = null;
    this.mrp = null;
    this.discount = null;
    this.gst = null;
    this.hsn = '';
  }

  deleteProduct(index: number) {
    this.products.splice(index, 1);
    this.calculateGrandTotal();
  }

  calculateGrandTotal() {
    this.grandTotal = this.products.reduce((sum, p) => sum + p.total, 0);
  }

  addBill() {
    if (!this.dl_no || !this.name || !this.mobile || !this.address) {
      alert('Please fill all customer details including DL No.');
      return;
    }
    if (this.products.length === 0) {
      alert('Add at least one product.');
      return;
    }

    const billDetails = {
      DL_no: this.dl_no,
      name: this.name,
      mobile: Number(this.mobile),
      address: this.address,
      bill_type: 'gst',
      products: this.products,
      grandTotal: this.grandTotal,
      client_id: this.client_id,
      pan_no: this.PAN_no,
      gst_no: this.GST_no,
      gst_amount: this.products.reduce((sum, p) => sum + p.gst_amount, 0),
    };
    console.log(billDetails);
    this.apiService.addbill(billDetails).subscribe((res: any) => {
      const billData = res.data.data.billData;
      const products = res.data.data.products;
      console.log('res', res);
      const totalGst = products.reduce((sum: number, prod: any) => sum + prod.gst_amount, 0);
      const InvoiceDate = new Date(billData.createdAt).toLocaleDateString('en-IN', {
        year: 'numeric',
        month: '2-digit',
        day: '2-digit',
      }).replace(/\//g, '-');
      let productsHtml = '';
      products.forEach((prod: any) => {
        productsHtml += `
          <tr>
            <td>${products.indexOf(prod) + 1}</td>
            <td>${prod.name}</td>
            <td>${prod.hsn}</td>
            <td>₹${prod.mrp}</td>
            <td>${prod.qty}</td>
            <td>${prod.gst}%</td>
            <td>${prod.discount}%</td>
            <td>₹${prod.total}</td>
          </tr>`;
      });
    
        const billHtmls =`
        <!DOCTYPE html>
<html>
<head>
  <title>GST Invoice</title>
</head>
<body style="font-family: Arial, sans-serif; font-size: 13px; margin: 0; padding: 0;">

  <div style="width: 960px; margin: 20px auto; padding: 10px; border: 1px solid #000; box-sizing: border-box;">

    <!-- Header -->
    <div style="text-align: center; font-weight: bold; font-size: 20px;">Prashant Medical Agency</div>
    <div style="text-align: center;">NEAR MAHAVIR MANDIR ,MITHLA COLONY ,DIGHA ,PATNA</div>
    <div style="text-align: center;">Ph: 9386469719 , DL NO: 5555-5756</div>

    <!-- Top Section -->
    <table style="width: 100%; margin-top: 10px; border-collapse: collapse;">
      <tr>
        <td style="width: 50%; vertical-align: top;">
          <strong>Receiver Details</strong><br>
          <strong>${billData.name}</strong><br>
          ${billData.address}<br>
          Phone: ${billData.mobile}<br>
          GSTIN: ${billData.gst_no} D.L.No: ${billData.DL_no}
        </td>
        <td style="width: 50%; vertical-align: top;">
          <strong>Supplier GSTIN:</strong> 03XCFHK7692K1ZF<br>
          <strong>INV NO:</strong> ${billData.bill_no}<br>
          <strong>INV Date:</strong> ${InvoiceDate}<br>
        </td>
      </tr>
    </table>

    <!-- GST Title -->
    <div style="text-align: center; font-weight: bold; text-decoration: underline; margin-top: 10px;">
      GST INVOICE
    </div>

    <!-- Product Table -->
    <table style="width: 100%; border-collapse: collapse; margin-top: 10px;" border="1">
      <thead>
        <tr>
          <th>SN</th>
          <th>Product Name</th>
          <th>HSN</th>
          <th>MRP</th>
          <th>Qty</th>
          <th>GST</th>
          <th>Discount</th>
          <th>Total</th>
        </tr>
      </thead>
      <tbody>
        ${productsHtml}
      </tbody>
    </table>

    <!-- HSN and Bank Details -->

    <!-- Totals Section -->
    <table style="width: 100%; margin-top: 10px; border-collapse: collapse;">
      <tr>
        <td style="text-align: right;"><strong>TOTAL GST:</strong>₹ ${totalGst} </td>
      </tr>
      <tr>
        <td style="text-align: right;"><strong>GRAND TOTAL:</strong>₹ ${billData.bill_amount}</td>
      </tr>
    </table>

    <!-- Footer -->
    <div style="text-align: center; margin-top: 20px;">
      <small>This software is powered by SuryainfoWeb.com</small><br>
      <strong>For KKKANIA MEDICAL AGENCY</strong><br>
      <small>E.&O.E.</small>
    </div>

  </div>
</body>
</html>

        `

      const printWindow = window.open('', '_blank');
      if (printWindow) {
        printWindow.document.write(billHtmls);
        printWindow.document.close();
        printWindow.onafterprint = () => printWindow.close();
        printWindow.print();
      }

      alert('GST Bill added successfully');
    });
 
  }
}
