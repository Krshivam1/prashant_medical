import { Component, OnInit } from '@angular/core';
 import { ApiService } from '../../service/api.service';
 import { NgbModal } from '@ng-bootstrap/ng-bootstrap';

 declare var bootstrap: any;
 @Component({
  selector: 'app-view-normal-bill',
  templateUrl: './view-normal-bill.component.html',
  styleUrl: './view-normal-bill.component.css'
})
export class ViewNormalBillComponent {
   bills: any[] = [];
   paginatedData: any[] = [];
   currentPage = 1;
   itemsPerPage = 50; // Adjust as needed
   totalItems: number = 0;
   totalPages: number = 0;
   searchTerm: string = '';
   isSearching: boolean = false; // To track whether search is active
   Math = Math;
   selectedBill: any = null;
  selectedProducts: any[] = [];
 
   constructor(private apiService: ApiService) { }
 
   ngOnInit(): void {
     this.loadbills();
   }
 
   loadbills(): void {
     this.apiService.getAllNormalBill(this.currentPage, this.itemsPerPage).subscribe((response) => {
       console.log(response);
       this.bills = response.data;
       this.totalItems = response.totalItems; // Assuming the API returns `totalItems`
       this.totalPages = response.totalPages; // Assuming the API returns `totalPages`
       this.paginatedData = this.bills;
       this.isSearching = false; // Reset search state
       console.log(this.bills);
     });
 
   }
 
   searchbills(): void {
     if (this.searchTerm.trim() === '') {
       // If search term is empty, reset to normal fetch
       this.loadbills();
       return;
     }
 
     const data = { 'search_term': this.searchTerm }; // Only sending the search term
 
     this.apiService.searchBill(data).subscribe((response) => {
       console.log(response);
       this.bills = response.data.data;
       this.paginatedData = this.bills; // Directly display results
       this.isSearching = true; // Mark as searching
     });
   }
 
   nextPage(): void {
     if (!this.isSearching && this.currentPage < this.totalPages) {
       this.currentPage++;
       this.loadbills();
     }
   }
 
   previousPage(): void {
     if (!this.isSearching && this.currentPage > 1) {
       this.currentPage--;
       this.loadbills();
     }
   }
 
   getBillId(id: number): void {
    this.apiService.getBillId(id).subscribe((response) => {
      const billData = response.data[0];
      this.selectedBill = billData;
      try {
        this.selectedProducts = JSON.parse(billData.products || '[]');
      } catch (e) {
        this.selectedProducts = [];
        console.error('Failed to parse products:', e);
      }

      const modalElement = document.getElementById('billDetailsModal');
      if (modalElement) {
        const modal = new bootstrap.Modal(modalElement);
        modal.show();
      }
    });
  }
}
 