
import { Component, Input, OnInit } from '@angular/core';
// import { EditDataService } from 'src/app/edit-data.service';
// import { AuthService } from '../../service/auth.service';
import { ActivatedRoute, Router } from '@angular/router';
import { ApiService } from '../../service/api.service';
@Component({
  selector: 'app-side-nav',
  templateUrl: './side-nav.component.html',
  styleUrls: ['./side-nav.component.css']
})
export class SideNavComponent implements OnInit {

  @Input() menuVisible: boolean = true;
  expandedMenu: string | null = null;

  constructor(private router: Router, private service: ApiService) { }
  menuItems: any[] = [];
  async ngOnInit(): Promise<void> {

    await this.get_menu()

  }
  async get_menu() {
    try {
      const menuItems = await this.service.get_user_menu().toPromise();
      // Now `menuItems` will contain the data returned by the service
      this.menuItems = menuItems.menus
      console.log(this.menuItems);
    } catch (error) {
      console.error('Error fetching menu items', error);
    }
  }


  onclick() {
    // this.edit.clearUserForEdit()
  }



  toggleMenu(menuId: string): void {
    if (this.expandedMenu === menuId) {
      this.expandedMenu = null; // Close the menu if it's already open
    } else {
      this.expandedMenu = menuId;
    }
  }

  isMenuExpanded(menuId: string): boolean {
    return this.expandedMenu === menuId;
  }

}
