import { Component, EventEmitter, OnInit, Output } from '@angular/core';

@Component({
  selector: 'app-dashboard',
  templateUrl: './dashboard.component.html',
  styleUrls: ['./dashboard.component.css']
})
export class DashboardComponent implements OnInit {
  isMenuVisible: boolean = true;

  toggleMenu(menuVisible: boolean): void {
    this.isMenuVisible = !this.isMenuVisible; // Toggle the menu visibility state
  }

  constructor() { }
  @Output() toggleDrawer: EventEmitter<void> = new EventEmitter<void>();
  ngOnInit(): void {
  }
  onToggleDrawer(): void {
    this.toggleDrawer.emit();
  }

}
