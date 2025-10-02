import { inject } from "@angular/core";
import { CanActivate, CanActivateFn, Router } from "@angular/router";
import { UserAuthService } from "../services/user-auth";
import { UserService } from "../services/user";
import { firstValueFrom } from "rxjs";


export const authGuard:CanActivateFn = async (route,state) => {
  const _userService = inject(UserService);
  const _userAuthService = inject(UserAuthService);
  const _router = inject(Router);

  const TOKEN:string = _userAuthService.getUserToken();

  // Não possui token no localstorage
  if (!TOKEN){
    return _router.navigate(['/login']);
  }

  // Verifica se o token é válido
  try{
    const resolve = await firstValueFrom(_userService.validateUser());
    console.log(resolve);
    return true;
  }catch{
    return _router.navigate(['/login']);
  }

  // const resolve = _userService.validateUser();

  // resolve.subscribe({
  //   next: response => {
  //     console.log(response);
  //     debugger
  //   },
  //   error: error =>{
  //     console.log(error);
  //     debugger;
  //   }
  // })
}
