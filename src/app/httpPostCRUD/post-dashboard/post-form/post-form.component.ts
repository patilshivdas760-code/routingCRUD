import { Component, OnInit } from '@angular/core';
import { FormControl, FormGroup, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { Iposts } from 'src/app/models/posts';
import { PostsService } from 'src/app/service/posts.service';

@Component({
  selector: 'app-post-form',
  templateUrl: './post-form.component.html',
  styleUrls: ['./post-form.component.scss']
})
export class PostFormComponent implements OnInit {

  isInEditMode : boolean = false
  postId !: string
  postObj !: Iposts
  postForm !: FormGroup
  userIdArr = [1,2,3,4,5,6,7,8,9,10]

  constructor(
    private _postService : PostsService,
    private _router : Router,
    private _routes : ActivatedRoute
  ) { }

  ngOnInit(): void {
    this.createPostForm()
    this.patchPostData()
   
  }

  patchPostData(){
     this.postId = this._routes.snapshot.params['postId']
    if(this.postId){
      this.isInEditMode = true
      this._postService.fetchPostById(this.postId)
          .subscribe({
            next : data => {
              this.postObj = data
              this.postForm.patchValue(data)
            },
            error : err => {
              console.log(err)
            }
          })
    }
  }

  createPostForm() {
    this.postForm = new FormGroup({
      title : new FormControl(null,[Validators.required]),
      content : new FormControl(null,[Validators.required]),
      id : new FormControl(5,[Validators.required])
    })
  }

  onAddPost(){
    if(this.postForm.valid){
      let Post_Obj : Iposts = this.postForm.value;

      this._postService.addPost(Post_Obj).subscribe({
        next : data => {
          console.log(data);  // got id here
          this.postForm.reset()

          // when we add obj then it will navigate to dashboard
          this._router.navigate(['posts'])
        },
        error : err => {
          console.log(err);
          
        }
      })
    }
  }


  onPostUpdate(){
    if(this.postForm.valid){
      let UPDATED_Obj : Iposts = {
        ...this.postForm.value,
        postId : this.postId
      }
      console.log(UPDATED_Obj);
      this._postService.updatePost(UPDATED_Obj)
          .subscribe({
            next : data => {
              console.log(data)
              this._router.navigate(['posts'])
            },
            error : err => {
              console.log(err)
            }
          })
    }
  }

}
