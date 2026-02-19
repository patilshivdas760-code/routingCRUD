import { NgModule } from "@angular/core";
import { RouterModule, Routes } from "@angular/router";
import { PostDashboardComponent } from "./httpPostCRUD/post-dashboard/post-dashboard.component";
import { PostComponent } from "./httpPostCRUD/post-dashboard/post/post.component";
import { PostFormComponent } from "./httpPostCRUD/post-dashboard/post-form/post-form.component";


const routes : Routes = [
    {
        path : 'posts',
        component : PostDashboardComponent
    },
    {
        path : '',
        redirectTo : 'posts',
        pathMatch: 'full'
    },
     {
        path : 'posts/addposts',
        component : PostFormComponent
    },
    
    {
        path : 'posts/:postId',
        component : PostComponent
    },
    
    {
        path : 'posts/:postId/edit',
        component : PostFormComponent
    }
]

@NgModule({
    imports : [RouterModule.forRoot(routes)],
    exports : [RouterModule]
})

export class AppRoutingModule { }