import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, RouteConfigLoadEnd } from '@angular/router';
import { DragonBallService } from '../../services/dragon-ball/dragon-ball.service';
@Component({
  selector: 'app-detail',
  imports: [],
  templateUrl: './detail.component.html',
  styleUrl: './detail.component.scss'
})
export class DetailComponent implements OnInit {
  constructor(private acticatedRoute:ActivatedRoute,
    private dragonBallService: DragonBallService
  ){}
  detailCharacter!: any;

  ngOnInit(): void {
    const { id }= this.acticatedRoute.snapshot.params;
    const data = this.dragonBallService.getCharacterById(id);

    data.subscribe((res:any) =>{
      console.log(res)
      this.detailCharacter = res;
    })
  }
}
