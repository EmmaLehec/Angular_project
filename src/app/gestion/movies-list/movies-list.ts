import { Component } from '@angular/core';
import { Input } from '@angular/core';
import { Movie } from '../../models/movie';
import { DatePipe } from '@angular/common';

@Component({
  selector: 'app-movies-list',
  imports: [DatePipe],
  templateUrl: './movies-list.html',
  styleUrl: './movies-list.scss',
})
export class MoviesList {
 @Input({required: true}) movie!: Movie


}
