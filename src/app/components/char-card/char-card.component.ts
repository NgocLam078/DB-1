import { Component, Input } from '@angular/core';
import { DragonBallCharacterModel } from '../../models/dragonball-character.model';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-char-card',
  imports: [RouterLink],
  templateUrl: './char-card.component.html',
  styleUrl: './char-card.component.scss'
})
export class CharCardComponent {
  @Input() item!:DragonBallCharacterModel
}
