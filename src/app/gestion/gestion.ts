import { Component } from '@angular/core';
import { inject } from '@angular/core';
import { MoviesApi } from '../services/movies-api';
import { Observable } from 'rxjs';
import { Movie } from '../models/movie';
import { DatePipe } from '@angular/common';
import { RouterLink } from '@angular/router';
import { HttpClient } from '@angular/common/http';
import { DestroyRef } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';

@Component({
  selector: 'app-gestion',
  imports: [DatePipe, RouterLink],
  templateUrl: './gestion.html',
  styleUrl: './gestion.scss',
})
export class Gestion {
private readonly moviesApi = inject(MoviesApi)
movies$: Observable<Movie[]> = this.moviesApi.getMovies()
private readonly httpClient = inject(HttpClient)

private destroyRef = inject(DestroyRef)   

movies: Movie[] = [];
ngOnInit(): void {
    this.moviesApi.getMovies().subscribe(movies => this.movies = movies);
}

deleteMovie(id: number): void {
    this.moviesApi.deleteMovie(id).pipe(takeUntilDestroyed(this.destroyRef)).subscribe(() => 
        this.movies = this.movies.filter(film => film.id !== id)
    );
}

updateMovie(movie : Movie): void {
    this.moviesApi.updateMovie(movie).pipe(takeUntilDestroyed(this.destroyRef)).subscribe((updatedMovie) => 
    this.movies = this.movies.map(film => film.id === updatedMovie.id ? updatedMovie : film)
    );
}

}