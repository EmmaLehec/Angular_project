import { Component } from '@angular/core';
import { Movie } from '../models/movie';
import { FormsModule } from '@angular/forms';
import { MoviesApi } from '../services/movies-api';
import { Observable } from 'rxjs';
import { inject } from '@angular/core';
import { Router } from '@angular/router';
import { ActivatedRoute } from '@angular/router';

@Component({
  selector: 'app-update-movie',
  imports: [FormsModule],
  templateUrl: './update-movie.html',
  styleUrl: './update-movie.scss',
})
export class UpdateMovie {
  movie: Movie = {
    title: '',
    director: '',
    releaseDate: new Date(),
    synopsis: '',
    id: 0,
    rate: 0, 
    image: undefined
}

  private readonly moviesApi = inject(MoviesApi)    
  private readonly router = inject(Router)
  private readonly route = inject(ActivatedRoute);
  formReleaseDate: string = ''; // pour l’input type="date"

ngOnInit(): void {
  const id = Number(this.route.snapshot.paramMap.get('id'));
  this.moviesApi.getMovie(id).subscribe(m => {
    this.movie = m;
    // Conversion pour l'input type="date"
    if (this.movie.releaseDate) {
      const d = new Date(this.movie.releaseDate);
      this.formReleaseDate = d.toISOString().substring(0, 10); // "yyyy-MM-dd"
    }
  });
}

  updateMovie(): void {
    this.movie.releaseDate = new Date(this.formReleaseDate);
    this.moviesApi.updateMovie(this.movie).subscribe(
       () => this.router.navigate(['/movies'])
   );
 }
}