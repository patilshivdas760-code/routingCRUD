import { Component, OnInit } from '@angular/core';
import { MatDialog, MatDialogConfig } from '@angular/material/dialog';
import { ActivatedRoute, Router } from '@angular/router';
import { Iposts } from 'src/app/models/posts';
import { PostsService } from 'src/app/service/posts.service';
import { GetConfirmComponent } from '../../get-confirm/get-confirm.component';
import { filter, switchMap } from 'rxjs';

@Component({
  selector: 'app-post',
  templateUrl: './post.component.html',
  styleUrls: ['./post.component.scss']
})
export class PostComponent implements OnInit {

  postsId !: string
  postObj !: Iposts

  constructor(
    private _routes : ActivatedRoute,
    private _postService : PostsService,
    private _dialog : MatDialog,
    private _router : Router
  ) { }

  ngOnInit(): void {
    this.getPost()
    console.log(this._routes.snapshot.params['postId'])
  }

  getPost(){
    this.postsId = this._routes.snapshot.params['postId']
    if(this.postsId){
      this._postService.fetchPostById(this.postsId)
          .subscribe({
            next : data => {
              this.postObj = data
            }
          })
    }
  }

  // onRemove(){
  //   let matConfig = new MatDialogConfig()
  //   matConfig.data = `Are you sure to remove the post ?`
  //   matConfig.width = "500px"
  //   matConfig.disableClose = true

  //   let matRef = this._dialog.open(GetConfirmComponent,matConfig)
  //   matRef.afterClosed().subscribe(flag => {
  //     if(flag){
  //       this._postService.removePost(this.postsId).subscribe({
  //         next : data => {
  //           this._router.navigate(['posts'])
  //         }
  //       })
  //     }
  //   })
  // }


  onRemove(){
    let matConfig  = new MatDialogConfig()
    matConfig.width = "500px"
    matConfig.data = `Are you sure to remove this post with id ${this.postsId}`
    matConfig.disableClose = true

    let matDialogRef = this._dialog.open(GetConfirmComponent,matConfig)
    matDialogRef.afterClosed().pipe(
      filter(flag => flag === true),
      switchMap(() => {
        return this._postService.removePost(this.postsId)
      })
    )
    .subscribe({
      next : data => {
        this._router.navigate(['posts'])
      }
    })
  }

}
