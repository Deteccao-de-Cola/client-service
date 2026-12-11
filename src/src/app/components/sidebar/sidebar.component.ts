import { Component, EventEmitter, OnInit, Output } from '@angular/core';
import { Router } from '@angular/router';
import { UsersService } from 'src/app/pages/user/shared/user.service';

declare interface RouteInfo {
  path: string;
  title: string;
  icon: string;
  class: string;
  permission?:string;
  subRoute?:RouteInfo[];
  hideForClient?: boolean;
}

export const ROUTES: RouteInfo[] = [

  {
    path: '/login',
    title: 'Login',
    icon: 'fa fa-sign-in text-info',
    class: '',
  },
  {
    path: '/prova/dashboard',
    title: 'Dashboard',
    icon: 'fas fa-chart-pie text-grey',
    class: '',
    permission: '',
    hideForClient: true
  },
  {
    path: '/user/my-account',
    title: 'Atualizar dados',
    icon: 'fa fa-user text-grey',
    class: '',
    permission: ''
  },
  {
    path: '/role',
    title: 'Papéis',
    icon: 'fa fa-users text-grey',
    class: '',
    permission: 'read role'
  },
  {
    path: '/permission',
    title: 'Permissões de usuários',
    icon: 'fa fa-lock text-grey',
    class: '',
    permission: 'read permission'
  },
  {
    path: '/user/assign',
    title: 'Atribuir Papeis',
    icon: 'fa fa-user-plus text-grey',
    class: '',
    permission: 'read role'
  },
  {
    path: '/questao',
    title: 'Lista de Questoes',
    icon: 'fa fa-question-circle text-grey',
    class: '',
    permission: 'read questao',
  },
  {
    path: '/prova',
    title: 'Lista de Provas',
    icon: 'fas fa-file text-grey',
    class: '',
    permission: 'read prova',
    hideForClient: true
  },
  {
    path: '/prova/import',
    title: 'Importar Provas',
    icon: 'fas fa-file-upload text-grey',
    class: '',
    permission: 'create prova'
  },
  {
    path: '/prova/list-contests',
    title: 'Provas disponíveis',
    icon: 'fa fa-calendar text-grey',
    class: '',
    permission: 'participate prova'
  },
  {
    path: '/prova/my-contests',
    title: 'Minhas Provas',
    icon: 'fas fa-stream text-grey',
    class: '',
    permission: 'participate prova'
  },
];

@Component({
  selector: 'app-sidebar',

  templateUrl: './sidebar.component.html',

  styleUrls: ['./sidebar.component.scss']
})
export class SidebarComponent implements OnInit {

  public menuItems: any[];
  public isCollapsed = true;
  sideBarCollapsed = true;
  subMenuColapsed : boolean[] = [];
  profilePhoto: any;
  userName: any;
  userInfo: any;
  isGuest = false;

  constructor(private router: Router, private userService: UsersService) { }
  @Output() emitSideBarCollapsed = new EventEmitter<boolean>();

  ngOnInit() {
    const permissions: string[] = JSON.parse(localStorage.getItem('permissions') || '[]');
    const isClient = permissions.includes('participate prova') && !permissions.includes('create prova');
    this.menuItems = ROUTES.filter(menuItem => !(menuItem.hideForClient && isClient));
    // o convidado da pesquisa não vê o menu
    this.isGuest = localStorage.getItem('isGuest') === 'true';
    if (this.isGuest) {
      this.menuItems = [];
    }
    this.router.events.subscribe(() => {
      this.isCollapsed = true;
    });
    const userInfo = JSON.parse(localStorage.getItem('userInfo') || '{}');
    this.userName = userInfo.name;
    this.profilePhoto = userInfo.fotoPerfil;

    this.emitSideBarCollapsed.emit(this.sideBarCollapsed);
    this.userInfo = JSON.parse(localStorage.getItem('userInfo') || '{}');

  }
  hideSideBar(){
    this.sideBarCollapsed = false;

    this.hideSubmenus('')
    this.emitSideBarCollapsed.emit(this.sideBarCollapsed);
  }

  expandSideBar(){

    this.sideBarCollapsed = true;
    this.hideSubmenus('')
    this.emitSideBarCollapsed.emit(this.sideBarCollapsed);
  }
  partialHideSideBar() {
    this.sideBarCollapsed = !this.sideBarCollapsed
    this.hideSubmenus('')
    this.emitSideBarCollapsed.emit(this.sideBarCollapsed);
  }

  showSubMenu($elementPath){
    if(this.sideBarCollapsed === false){
      this.subMenuColapsed[$elementPath] = !this.subMenuColapsed[$elementPath]
      this.hideSubmenus($elementPath)
    }
  }


  hideSubmenus($elementPath){
    for (const item in this.subMenuColapsed){
      if($elementPath === item){
        continue;
      }
      this.subMenuColapsed[item] = false
    }
  }

  logout(){
    this.userService.logout().subscribe(() => {
      localStorage.setItem('permissions', JSON.stringify(""))
      this.router.navigate(['/login']);
    })
  }
}
