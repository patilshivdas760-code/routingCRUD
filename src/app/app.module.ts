import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';

import { AppComponent } from './app.component';
import { PostDashboardComponent } from './httpPostCRUD/post-dashboard/post-dashboard.component';
import { NavbarComponent } from './httpPostCRUD/navbar/navbar.component';
import { GetConfirmComponent } from './httpPostCRUD/get-confirm/get-confirm.component';
import { PostComponent } from './httpPostCRUD/post-dashboard/post/post.component';
import { PostFormComponent } from './httpPostCRUD/post-dashboard/post-form/post-form.component';
import { AppRoutingModule } from './app-routing.module';
import { MaterialModule } from './material/material.module';
import { HTTP_INTERCEPTORS, HttpClientModule } from '@angular/common/http';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { MatSnackBarModule } from '@angular/material/snack-bar';
import { MatIconModule } from '@angular/material/icon';
import { MatDialogModule } from '@angular/material/dialog';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { ReactiveFormsModule } from '@angular/forms';
import { PostCardComponent } from './httpPostCRUD/post-dashboard/post-card/post-card.component';
import { AuthInterceptor } from './service/auth.interceptor';


@NgModule({
  declarations: [
    AppComponent,
    PostDashboardComponent,
    NavbarComponent,
    GetConfirmComponent,
    PostComponent,
    PostFormComponent,
    PostCardComponent
  ],
  imports: [
    BrowserModule,
    AppRoutingModule,
    MaterialModule,
    HttpClientModule,
    BrowserAnimationsModule,
    MatButtonModule,
    MatCardModule,
    MatSnackBarModule,
    MatIconModule,
    MatDialogModule,
    MatProgressSpinnerModule,
    ReactiveFormsModule
  ],
  providers: [{
    provide : HTTP_INTERCEPTORS,
    useClass : AuthInterceptor,
    multi : true
}],
  bootstrap: [AppComponent]
})
export class AppModule { }
