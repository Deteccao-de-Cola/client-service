import { ActivatedRouteSnapshot, RouterStateSnapshot } from '@angular/router';

export const permissionGuard = (route: ActivatedRouteSnapshot, state: RouterStateSnapshot) => {
  return JSON.parse(localStorage.getItem('permissions')).includes(route.data.permission) ? true : false;
}

export const permissionTemplateGuard = (name : string) => {
  return JSON.parse(localStorage.getItem('permissions')).includes(name) ? true : false;
}
