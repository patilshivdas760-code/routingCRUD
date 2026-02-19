import { Injectable } from '@angular/core';
import {
  HttpRequest,
  HttpHandler,
  HttpEvent,
  HttpInterceptor
} from '@angular/common/http';
import { finalize, Observable } from 'rxjs';
import { LoaderService } from './loader.service';

@Injectable()
export class AuthInterceptor implements HttpInterceptor {

  constructor(
    private _loaderService : LoaderService
  ) {}

  intercept(request: HttpRequest<unknown>, 
    next: HttpHandler): Observable<HttpEvent<unknown>> {
    // return next.handle(request);

      this._loaderService.setSpinnerStatus(true)

    const modifiedReq = request.clone({
      setHeaders : {
        "Auth" : "JWT Token From LS" 
      }
    })
    return next.handle(modifiedReq)
      .pipe(
        finalize(() => {
          this._loaderService.setSpinnerStatus(false)
        })
      )
  }
}
