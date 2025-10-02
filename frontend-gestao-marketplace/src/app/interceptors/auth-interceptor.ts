import { HttpHandlerFn, HttpRequest } from "@angular/common/http";
import { UserAuthService } from "../services/user-auth";
import { inject } from "@angular/core";

export const AuthInterceptor = (req:HttpRequest<any>, next: HttpHandlerFn) => {
  const _userAuthService = inject(UserAuthService);

  const TOKEN:string = _userAuthService.getUserToken();

  if (TOKEN){
    const newReq:HttpRequest<any> = req.clone({
      headers: req.headers.append('Authorization',`Bearer ${TOKEN}`),
    });

    return next(newReq);
  }

  return next(req);
}
