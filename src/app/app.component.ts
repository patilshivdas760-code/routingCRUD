import { Component, inject, OnInit } from '@angular/core';
import { LoaderService } from './service/loader.service';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.scss']
})
export class AppComponent implements OnInit{
  title = 'routingCRUD';

  private loaderService = inject(LoaderService)

  isLoading : boolean = false 

  ngOnInit() :void {
    this.loaderService.spinnerStstudObs$.subscribe(res => {
      this.isLoading = res
    })
  }

}
