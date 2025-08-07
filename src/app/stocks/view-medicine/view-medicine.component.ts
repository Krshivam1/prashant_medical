import { Component, OnInit } from '@angular/core';
import { ApiService } from '../../service/api.service';

@Component({
  selector: 'app-view-medicine',
  templateUrl: './view-medicine.component.html',
})
export class ViewMedicineComponent implements OnInit {
  medicines: any[] = [];
  paginatedData: any[] = [];
  currentPage = 1;
  itemsPerPage = 50; // Adjust as needed
  totalItems: number = 0;
  totalPages: number = 0;
  searchTerm: string = '';
  isSearching: boolean = false; // To track whether search is active
  Math = Math;
  constructor(private apiService: ApiService) { }

  ngOnInit(): void { 
    this.loadMedicines();
  }

  loadMedicines(): void {
    this.apiService.getAllMedi(this.currentPage, this.itemsPerPage).subscribe((response) => {
      this.medicines = response.data;
      this.totalItems = response.totalItems; // Assuming the API returns `totalItems`
      this.totalPages = response.totalPages; // Assuming the API returns `totalPages`
      this.paginatedData = this.medicines;
      this.isSearching = false; // Reset search state
    });
  }

  searchMedicines(): void {
    if (this.searchTerm.trim() === '') {
      // If search term is empty, reset to normal fetch
      this.loadMedicines();
      return;
    }

    const data = { 'search_term': this.searchTerm }; // Only sending the search term

    this.apiService.MediSearch(data).subscribe((response) => {
      console.log(response);
      this.medicines = response.data.data;
      this.paginatedData = this.medicines; // Directly display results
      this.isSearching = true; // Mark as searching
    });
  }

  nextPage(): void {
    if (!this.isSearching && this.currentPage < this.totalPages) {
      this.currentPage++;
      this.loadMedicines();
    } 
  }

  previousPage(): void {
    if (!this.isSearching && this.currentPage > 1) {
      this.currentPage--;
      this.loadMedicines();
    }
  }

  editItem(id: number): void {
    // Implement the edit functionality
  }
}
