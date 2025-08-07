import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class SearchService {

  constructor() { }

  // Function to search through the data dynamically based on the provided keys
  searchData(data: any[], searchTerm: string, keys: string[], dateKeys: string[] = []): any[] {
    if (!searchTerm) return data;

    const lowerCaseSearchTerm = searchTerm.toLowerCase();

    return data.filter(item => {
      return (
        // Search regular keys
        keys.some(key => {
          const value = item[key] ? item[key].toString().toLowerCase() : '';
          return value.includes(lowerCaseSearchTerm);
        }) ||
        // Search date keys with formatted dates
        dateKeys.some(dateKey => {
          if (!item[dateKey]) return false;

          // Convert the date to 'dd/MM/yyyy' format
          const formattedDate = new Date(item[dateKey]).toLocaleDateString('en-GB'); // Ensure consistent format
          return formattedDate.includes(searchTerm);
        })
      );
    });
  }


  // Function for paginating the data
  paginateData(data: any[], currentPage: number, itemsPerPage: number): any[] {
    const startIndex = (currentPage - 1) * itemsPerPage;
    const endIndex = startIndex + itemsPerPage;
    return data.slice(startIndex, endIndex);
  }

  // Function to calculate total number of pages
  calculateTotalPages(data: any[], itemsPerPage: number): number {
    return Math.ceil(data.length / itemsPerPage);
  }
}
