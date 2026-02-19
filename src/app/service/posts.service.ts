import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { map, Observable } from 'rxjs';
import { environment } from 'src/environments/environment';
import { Iposts, IresPost } from '../models/posts';
import { SnackbarService } from './snackbar.service';

@Injectable({
  providedIn: 'root'
})
export class PostsService {

  BASE_URL : string = environment.BASE_URL
  POST_URL : string = `${this.BASE_URL}/posts.json`

  constructor(
    private _httpClient : HttpClient,
    private _snackbar : SnackbarService
  ) { }

  fetchPosts() : Observable<any>{
    return this._httpClient.get<any>(this.POST_URL).pipe(
      map(obj => {
        let postsArr : Array<Iposts> = []
        for(const key in obj){
          postsArr.unshift({...obj[key], postId : key})
        }
        return postsArr
      })
    )
  }

  addPost(obj : Iposts) : Observable<IresPost>{
    this._snackbar.opensnackbar(`Post added successfully!!!!`)
    return this._httpClient.post<any>(this.POST_URL,obj)
  }

  //to get id >>> user clicked card
  fetchPostById(id : string) : Observable<Iposts> {
    let POSTT_URL = `${this.BASE_URL}/posts/${id}.json`
    console.log(POSTT_URL);
    
    return this._httpClient.get<Iposts>(POSTT_URL)
  }

  removePost(id : string) : Observable<any>{
    let REMOVE_URL = `${this.BASE_URL}/posts/${id}.json`
    this._snackbar.opensnackbar(`Post removed successfully!!!`)
    return this._httpClient.delete(REMOVE_URL)
  }

  updatePost(update : Iposts) : Observable<Iposts>{
    let UPDATED_URL = `${this.BASE_URL}/posts/${update.id}.json`
    this._snackbar.opensnackbar(`Post updated successfully!!!`)

    return this._httpClient.patch<Iposts>(UPDATED_URL,update)
  }
}
