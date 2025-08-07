import { useState } from "react"
import Movie from "./Movie.jsx"
import "./Movie.css"

const Movies = () => {
    const [datas, setDatas] = useState([
        {
            title: "Judul Film 1",
            year: 2021,
            poster: "https://picsum.photos/200/300",
            genre: "Horror"
        },

        {
            title: "Judul Film 2",
            year: 2021,
            poster: "https://picsum.photos/200/300",
            genre: "Horror"
        },

        {
            title: "Judul Film 3",
            year: 2021,
            poster: "https://picsum.photos/200/300",
            genre: "Horror"
        },

        {
            title: "Judul Film 4",
            year: 2021,
            poster: "https://picsum.photos/200/300",
            genre: "Horror"
        },

        {
            title: "Judul Film 5",
            year: 2021,
            poster: "https://picsum.photos/200/300",
            genre: "Horror"
        },

        {
            title: "Judul Film 6",
            year: 2021,
            poster: "https://picsum.photos/200/300",
            genre: "Horror"
        },

        {
            title: "Judul Film 7",
            year: 2021,
            poster: "https://picsum.photos/200/300",
            genre: "Horror"
        },

        {
            title: "Judul Film 8",
            year: 2021,
            poster: "https://picsum.photos/200/300",
            genre: "Horror"
        },

        {
            title: "Judul Film 9",
            year: 2021,
            poster: "https://picsum.photos/200/300",
            genre: "Horror"
        },
    ]);

    console.log(datas);

    return (
        <div className="container">
            <h1>Koleksi Film</h1>
            <div className="movies-grid">
                {datas.map((data, index) => (
                    <Movie
                    title={data.title}
                    year={data.year}
                    poster={data.poster}
                    genre={data.genre}
                    key={'${data.title}-${index}'}
                    />
                ))}
            </div>
            <button onClick="#"> Add Movie</button>
        </div>
    )
}

export default Movies;