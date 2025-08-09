import { Component, OnInit } from '@angular/core';
import { DragonBallService } from '../../services/dragon-ball/dragon-ball.service';
import { DragonBallCharacterModel } from '../../models/dragonball-character.model';
import { CharCardComponent } from '../../components/char-card/char-card.component';

@Component({
  selector: 'app-home',
  imports: [CharCardComponent],
  templateUrl: './home.component.html',
  styleUrl: './home.component.scss'
})
export class HomeComponent implements OnInit{
  constructor(private dragonBallService: DragonBallService){}

  data : DragonBallCharacterModel[]= []
  ngOnInit(){
    this.dragonBallService.getAllcharacters().subscribe((Response: any)=> {
      console.log(Response);
      this.data= Response.items
    })
  }
}
