import { Component } from '@angular/core';
import { ApiService } from '../../service/api.service';

@Component({
  selector: 'app-add-normal-bill',
  templateUrl: './add-normal-bill.component.html',
  styleUrls: ['./add-normal-bill.component.css']
})
export class AddNormalBillComponent {

  name = '';
  mobile = '';
  address = ''; 
  medicine = '';
  product_id = 0;
  medicineSuggestions: any[] = [];
  qty: number | null = null;
  mrp: number | null = null;
  discount: number | null = null;


  products: {
    id: number;
    medicine: string;
    qty: number;
    mrp: number;
    discount: number;
    total: number;
  }[] = [];

  grandTotal = 0;
  constructor(private apiService: ApiService) { }
  addProduct() {
    if (this.medicine && this.qty && this.mrp) {
      const discountAmount = (this.mrp * this.qty) * ((this.discount || 0) / 100);
      const total = parseFloat((this.mrp * this.qty - discountAmount).toFixed(2));
      this.products.push({
        id: this.product_id,
        medicine: this.medicine,
        qty: this.qty,
        mrp: this.mrp,
        discount: this.discount || 0,
        total
      });

      this.calculateGrandTotal();
      this.medicine = '';
      this.qty = null;
      this.mrp = null;
      this.discount = null;
    } else {
      alert('Please fill all product details.');
    }
  }

  calculateGrandTotal() {
    this.grandTotal = this.products.reduce((sum, product) => sum + product.total, 0);
  }
  deleteProduct(index: number) {
    this.products.splice(index, 1);
    this.calculateGrandTotal();
  }
  addBill() {
    if (!this.name || !this.mobile || !this.address) {
      alert('Please fill customer details.');
      return;
    }

    const billDetails = {
      name: this.name,
      mobile: Number(this.mobile),
      address: this.address,
      products: this.products,
      grandTotal: this.grandTotal,
      bill_type: 'normal'
    };

    console.log('Bill Details:', billDetails);
    this.apiService.addbill(billDetails).subscribe((response) => {
      console.log('Bill Added:', response);

      const billData = response.data.data.billData;
      const products = response.data.data.products;

      // Create dynamic HTML for the bill
      let productsHtml = '';
      products.forEach((product: { name: any; mrp: any; qty: any; discount: any; total: any; }) => {
        productsHtml += `
          <tr>
            <td style="padding: 8px; border: 1px solid #ddd;">${product.name}</td>
            <td style="padding: 8px; border: 1px solid #ddd;">₹${product.mrp}</td>
            <td style="padding: 8px; border: 1px solid #ddd;">${product.qty}</td>
            <td style="padding: 8px; border: 1px solid #ddd;">${product.discount}%</td>
            <td style="padding: 8px; border: 1px solid #ddd;">₹${product.total}</td>
          </tr>
        `;
      });

      const billHtml = `
      <!DOCTYPE html>
      <html lang="en">
      <head>
          <meta charset="UTF-8">
          <meta name="viewport" content="width=device-width, initial-scale=1.0">
          <title>Invoice - Prashant Medical Agency</title>
          <style>
              body {
                  font-family: Arial, sans-serif;
                  margin: 20px;
                  padding: 20px;
                  border: 1px solid #ccc;
                  max-width: 700px;
              }
              .header {
                  text-align: center;
                  margin-bottom: 20px;
              }
              .header h2 {
                  margin: 0;
              }
              .header p {
                  margin: 5px 0;
                  font-size: 14px;
              }
              .section {
                  display: flex;
                  justify-content: space-between;
                  margin-bottom: 20px;
              }
              .section strong {
                  font-size: 14px;
              }
              .table {
                  width: 100%;
                  border-collapse: collapse;
                  margin-bottom: 20px;
                  text-align: left;
              }
              .table th, .table td {
                  padding: 8px;
                  border: 1px solid #ddd;
              }
              .table th {
                  background-color: #f4f4f4;
              }
              .totals {
                  display: flex;
                  justify-content: space-between;
                  font-size: 16px;
                  margin-top: 20px;
              }
              .grand-total {
                  text-align: right;
                  font-size: 18px;
                  font-weight: bold;
                  margin-top: 10px;
              }
              .footer {
                  font-size: 12px;
                  text-align: center;
                  margin-top: 30px;
              }
          </style>
      </head>
      <body>
          <div class="header">
              <h2>Prashant Medical Agency</h2>
              <p>1234 Medical Lane, City, State, Pincode</p>
              <p>Phone: +91-9876543210 | Email: info@prashantmedical.com</p>
          </div>

          <div class="section">
              <div>
                  <strong>From:</strong>
                  <p>Prashant Medical Agency</p>
              </div>
              <div>
                  <strong>To:</strong>
                  <p>${billData.name}</p>
                  <p>${billData.address}</p>
              </div>
          </div>

          <div class="section">
              <div>
                  <strong>Invoice No:</strong> ${billData.bill_no} <br>
                  <strong>Invoice Date:</strong> ${new Date(billData.createdAt).toLocaleDateString()} <br>
                  <strong>Due Date:</strong> [Due Date]
              </div>
          </div>

          <table class="table">
              <thead>
                  <tr>
                      <th>Item</th>
                      <th>MRP</th>
                      <th>Qty</th>
                      <th>Discount</th>
                      <th>Total (₹)</th>
                  </tr>
              </thead>
              <tbody>
                  ${productsHtml}
              </tbody>
          </table>

          <div class="totals">
              <div><strong>Subtotal:</strong> ₹${billData.bill_amount}</div>
          </div>
          <div class="grand-total">
              <strong>Grand Total: ₹${billData.bill_amount}</strong>
          </div>

          <div class="footer">
              <p>Terms & Conditions: Payment due within 15 days. Late payment may incur an additional fee.</p>
          </div>
      </body>
      </html>
      `;


      // Create a new window for printing
      // const printWindow = window.open('', '', 'height=600,width=800');
      // printWindow?.document.write(billHtml);
      // printWindow?.document.close();
      // printWindow?.print();
      const printWindow = window.open('', '_blank');
      if (printWindow) {
        printWindow.document.open();
        printWindow.document.write(billHtml);
        printWindow.document.close();

        printWindow.onafterprint = () => {
          printWindow.close();
        };

        // Trigger print
        printWindow.print();
      }
      alert('Bill added successfully.');
    });
  }
  fetchMedicineSuggestions() {
    if (this.medicine.length > 2) {
      this.apiService.MediSearch({ search_term: this.medicine }).subscribe((response: any) => {
        console.log('Suggestions:', response);
        this.medicineSuggestions = response.data.data;
      });
    } else {
      this.medicineSuggestions = [];
    }
  }

  selectMedicine(medicine: any) {
    this.medicine = medicine.name;
    this.mrp = medicine.MRP
    this.product_id = medicine.id;
    console.log('Selected Medicine:', medicine);

  }

}
