/* ==========================================
   CineBook Pro
   File: movies.js
   Description:
   Movie Database & Movie Functions
========================================== */

/* ===========================
   MOVIE DATABASE
=========================== */

const movies = [

    {
        id: 1,

        code: "superman",

        title: "Superman",

        genre: "Action / Adventure",

        rating: 8.9,

        duration: "2h 15m",

        year: 2025,

        price: 15,

        poster: "assets/posters/superman.jpg",

        description:
            "The Man of Steel returns to defend Earth from powerful new threats."

    },

    {
        id: 2,

        code: "avengers",

        title: "Avengers",

        genre: "Action / Sci-Fi",

        rating: 9.2,

        duration: "2h 32m",

        year: 2019,

        price: 18,

        poster: "assets/posters/avengers.jpg",

        description:
            "Earth's mightiest heroes unite to save humanity."

    },

    {
        id: 3,

        code: "jurassic",

        title: "Jurassic World",

        genre: "Adventure",

        rating: 8.6,

        duration: "2h 05m",

        year: 2022,

        price: 16,

        poster: "assets/posters/jurassic-world.jpg",

        description:
            "Dinosaurs once again roam the Earth in an epic adventure."

    },

    {
        id: 4,

        code: "spiderman",

        title: "Spider-Man",

        genre: "Action",

        rating: 8.8,

        duration: "2h 10m",

        year: 2021,

        price: 17,

        poster: "assets/posters/spider-man.jpg",

        description:
            "Peter Parker faces his biggest challenge yet."

    },

    {
        id: 5,

        code: "insideout",

        title: "Inside Out 2",

        genre: "Animation",

        rating: 8.5,

        duration: "1h 48m",

        year: 2024,

        price: 14,

        poster: "assets/posters/inside-out-2.jpg",

        description:
            "A heartwarming adventure through a world of emotions."

    },

    {
        id: 6,

        code: "mission",

        title: "Mission: Impossible",

        genre: "Action / Thriller",

        rating: 9.0,

        duration: "2h 28m",

        year: 2025,

        price: 19,

        poster: "assets/posters/mission-impossible.jpg",

        description:
            "Ethan Hunt returns for another impossible mission."

    }

];

/* ===========================
   GET ALL MOVIES
=========================== */

function getMovies() {

    return movies;

}

/* ===========================
   GET MOVIE BY CODE
=========================== */

function getMovie(code) {

    return movies.find(movie => movie.code === code);

}

/* ===========================
   GET MOVIE PRICE
=========================== */

function getMoviePrice(code) {

    const movie = getMovie(code);

    return movie ? movie.price : 0;

}

/* ===========================
   GET MOVIE TITLE
=========================== */

function getMovieTitle(code) {

    const movie = getMovie(code);

    return movie ? movie.title : "";

}

/* ===========================
   POPULATE MOVIE DROPDOWN
=========================== */

function populateMovieDropdown() {

    const dropdown =
        document.getElementById("movie");

    if (!dropdown) {

        return;

    }

    dropdown.innerHTML = "";

    movies.forEach(movie => {

        const option =
            document.createElement("option");

        option.value = movie.code;

        option.textContent =
            `${movie.title} ($${movie.price})`;

        dropdown.appendChild(option);

    });

}

/* ===========================
   GET HIGHEST RATED MOVIE
=========================== */

function getHighestRatedMovie() {

    return movies.reduce(

        (highest, current) =>

            current.rating > highest.rating

                ? current

                : highest

    );

}

/* ===========================
   SEARCH MOVIES
=========================== */

function searchMovies(keyword) {

    keyword = keyword.toLowerCase();

    return movies.filter(movie =>

        movie.title
            .toLowerCase()
            .includes(keyword) ||

        movie.genre
            .toLowerCase()
            .includes(keyword)

    );

}

/* ===========================
   GET MOVIES BY GENRE
=========================== */

function getMoviesByGenre(genre) {

    return movies.filter(

        movie =>

            movie.genre
                .toLowerCase()
                .includes(
                    genre.toLowerCase()
                )

    );

}

/* ===========================
   RANDOM MOVIE
=========================== */

function getRandomMovie() {

    const index =
        Math.floor(
            Math.random() * movies.length
        );

    return movies[index];

}

/* ===========================
   TOTAL MOVIES
=========================== */

function totalMovies() {

    return movies.length;

}

/* ===========================
   END OF FILE
=========================== */