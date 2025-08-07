import { Component, EventEmitter, HostListener, OnInit, Output } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-header',
  templateUrl: './header.component.html',
  styleUrls: ['./header.component.css']
})
export class HeaderComponent implements OnInit {
  profile_name: any
  role: any;
  @Output() toggleMenu: EventEmitter<boolean> = new EventEmitter<boolean>();

  toggleSideMenu(): void {
    this.toggleMenu.emit(true); // Emit 'true' indicating menu visibility
  }
  constructor(private router: Router) { }

  ngOnInit(): void {
    this.profile_name = localStorage.getItem('emp_code')
    this.role = localStorage.getItem('emp_designation')

  }
  logout() {
    localStorage.clear();
    // localStorage.removeItem('userId');
    // localStorage.removeItem('email');
    // localStorage.removeItem('userName');
    // localStorage.removeItem('token');
    // localStorage.removeItem('refresh_token');
    this.router.navigate(['']);
  }
  toggleFullscreen() {
    if (!document.fullscreenElement) {
      this.enterFullscreen();
    } else {
      this.exitFullscreen();
    }
  }

  // Method to enter fullscreen mode
  private enterFullscreen() {
    const elem = document.documentElement;
    if (elem.requestFullscreen) {
      elem.requestFullscreen();
    } else if ((elem as any).mozRequestFullScreen) { // Firefox
      (elem as any).mozRequestFullScreen();
    } else if ((elem as any).webkitRequestFullscreen) { // Chrome, Safari, and Opera
      (elem as any).webkitRequestFullscreen();
    } else if ((elem as any).msRequestFullscreen) { // IE/Edge
      (elem as any).msRequestFullscreen();
    }
  }

  // Method to exit fullscreen mode
  private exitFullscreen() {
    if (document.exitFullscreen) {
      document.exitFullscreen();
    } else if ((document as any).mozCancelFullScreen) { // Firefox
      (document as any).mozCancelFullScreen();
    } else if ((document as any).webkitExitFullscreen) { // Chrome, Safari, and Opera
      (document as any).webkitExitFullscreen();
    } else if ((document as any).msExitFullscreen) { // IE/Edge
      (document as any).msExitFullscreen();
    }
  }

  // Listen for the escape key to exit fullscreen
  @HostListener('document:keydown', ['$event'])
  handleKeydown(event: KeyboardEvent) {
    if (event.key === 'Escape') {
      this.exitFullscreen();
    }
  }
}
