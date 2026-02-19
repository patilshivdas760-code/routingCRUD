import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class LoaderService {

  constructor() { }

  private spinnerStatusSub$ : BehaviorSubject<boolean> = new BehaviorSubject<boolean>(false)

  spinnerStstudObs$ : Observable<boolean> = this.spinnerStatusSub$.asObservable()

  setSpinnerStatus(flag : boolean){
    this.spinnerStatusSub$.next(flag)
  }

}
