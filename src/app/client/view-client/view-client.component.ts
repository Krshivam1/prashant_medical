import { Component, OnInit } from '@angular/core';
import { ApiService } from '../../service/api.service';

@Component({
  selector: 'app-view-client',
  templateUrl: './view-client.component.html',
  styleUrls: ['./view-client.component.css']
})
export class ViewClientComponent implements OnInit {
  clients: any[] = [];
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
    this.loadClients();
  }

  loadClients(): void {
    this.apiService.getAllClient(this.currentPage, this.itemsPerPage).subscribe((response) => {
      console.log(response);
      this.clients = response.data;
      this.totalItems = response.totalItems; // Assuming the API returns `totalItems`
      this.totalPages = response.totalPages; // Assuming the API returns `totalPages`
      this.paginatedData = this.clients;
      this.isSearching = false; // Reset search state
      console.log(this.clients);
    });

  }

  searchClients(): void {
    if (this.searchTerm.trim() === '') {
      // If search term is empty, reset to normal fetch
      this.loadClients();
      return;
    }

    const data = { 'search_term': this.searchTerm }; // Only sending the search term

    this.apiService.searchClient(data).subscribe((response) => {
      console.log(response);
      this.clients = response.data.data;
      this.paginatedData = this.clients; // Directly display results
      this.isSearching = true; // Mark as searching
    });
  }

  nextPage(): void {
    if (!this.isSearching && this.currentPage < this.totalPages) {
      this.currentPage++;
      this.loadClients();
    }
  }

  previousPage(): void {
    if (!this.isSearching && this.currentPage > 1) {
      this.currentPage--;
      this.loadClients();
    }
  }

  editClient(id: number): void {
    // Implement the edit functionality
  }
}
