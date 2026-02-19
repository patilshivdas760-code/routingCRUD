import { Component, OnInit } from '@angular/core';
import { Iposts } from 'src/app/models/posts';
import { PostsService } from 'src/app/service/posts.service';

@Component({
  selector: 'app-post-dashboard',
  templateUrl: './post-dashboard.component.html',
  styleUrls: ['./post-dashboard.component.scss']
})
export class PostDashboardComponent implements OnInit {

  postsArr : Array<Iposts> = []

  constructor(
    private _postService : PostsService
  ) { }

  ngOnInit(): void {
    this.getPost() 
  }

  trackById(index:number,post : Iposts){
    return post.id
  }

  getPost(){
    this._postService.fetchPosts().subscribe({
      next : data => {
        console.log(data);
        this.postsArr = data
      },
      error : err => {
        console.log(err)
      }
    })
  }

}
