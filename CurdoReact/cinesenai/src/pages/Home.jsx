import "./Home.css";
import { FilmeCard } from "../components/FilmeCard";
import { useState } from "react";

const GENERO_LABELS = {
  ACAO: "Acao",
  COMEDIA: "Comédia",
  DRAMA: "Drama",
  TERROR: "Terror",
  ROMANCE: "Romance",
  FICCAO_CIENTIFICA: "Ficção Científica",
  ANIMACAO: "Animação",
  DOCUMENTARIO: "Documentário",
  SUSPENSE: "Suspense",
  DORAMA: "Dorama",
  ESPORTE: "Esporte",
  CULT: "Cult",
  AVENTURA: "Aventura",
  MUSICAL: "Musical",
};

const filmes = [
  {
    id: 1,
    titulo: "Duna: Parte Dois",
    genero: "FICCAO_CIENTIFICA",
    duracaoMinutos: 166,
    urlPoster:
      "https://image.tmdb.org/t/p/w500/1pdfLvkbY9ohJlCjQH2CZjjYVvJ.jpg",
    descricao: "Paul Atreides une-se aos Fremen em busca de vingança.",
  },
  {
    id: 2,
    titulo: "Divertida Mente 2",
    genero: "ANIMACAO",
    duracaoMinutos: 96,
    urlPoster:
      "https://image.tmdb.org/t/p/w500/vpnVM9B6NMmQpWeZvzLvDESb2QY.jpg",
    descricao: "Riley entra na adolescência e novas emoções chegam.",
  },
  {
    id: 3,
    titulo: "Oppenheimer",
    genero: "DRAMA",
    duracaoMinutos: 180,
    urlPoster:
      "https://image.tmdb.org/t/p/w500/8Gxv8gSFCU0XGDykEGv7zR1n2ua.jpg",
    descricao: "A história do pai da bomba atômica.",
  },
  {
    id: 4,
    titulo: "Interestelar",
    genero: "FICCAO_CIENTIFICA",
    duracaoMinutos: 169,
    urlPoster:
      "https://image.tmdb.org/t/p/w500/gEU2QniE6E77NI6lCU6MxlNBvIx.jpg",
    descricao:
      "Exploradores viajam através de um buraco de minhoca para salvar a humanidade.",
  },
  {
    id: 5,
    titulo: "Velozes e Furiosos 10",
    genero: "ACAO",
    duracaoMinutos: 141,
    urlPoster: "https://image.tmdb.org/t/p/w500/fiVW06jE7z9YnO4trhaMEdclSiC.jpg",
    descricao: "Dominic Toretto enfrenta um novo inimigo que ameaça sua família.",
  },
  {
    id: 6,
    titulo: "Titanic",
    genero: "ROMANCE",
    duracaoMinutos: 194,
    urlPoster: "https://image.tmdb.org/t/p/w500/9xjZS2rlVxm8SFx8kPC3aIGCOYQ.jpg",
    descricao: "Dois jovens de mundos diferentes se apaixonam durante uma viagem no Titanic.",
  },
   {
    id: 7,
    titulo: "Invocação do Mal",
    genero: "TERROR",
    duracaoMinutos: 112,
    urlPoster: "https://image.tmdb.org/t/p/w500/wVYREutTvI2tmxr6ujrHT704wGF.jpg",
    descricao: "Um casal de investigadores paranormais enfrenta uma presença assustadora.",
  },
   {
    id: 8,
    titulo: "Se Beber, Não Case!",
    genero: "COMEDIA",
    duracaoMinutos: 100,
    urlPoster: "https://image.tmdb.org/t/p/w500/A0uS9rHR56FeBtpjVki16M5xxSW.jpg",
    descricao: "Amigos acordam em Las Vegas sem lembrar do que aconteceu na noite anterior.",
  },
  {
    id: 9,
    titulo: "Jurassic Park",
    genero: "AVENTURA",
    duracaoMinutos: 127,
    urlPoster: "https://image.tmdb.org/t/p/w500/oU7Oq2kFAAlGqbU4VoAE36g4hoI.jpg",
    descricao: "Cientistas criam um parque com dinossauros, mas tudo sai do controle.",
  },
  {
    id: 10,
    titulo: "O Rei Leão",
    genero: "ANIMACAO",
    duracaoMinutos: 88,
    urlPoster: "https://image.tmdb.org/t/p/w500/sKCr78MXSLixwmZ8DyJLrpMsd15.jpg",
    descricao: "Simba precisa enfrentar seu passado e recuperar seu lugar como rei.",
  },
  {
    id: 11,
    titulo: "O Poderoso Chefão",
    genero: "CRIME",
    duracaoMinutos: 175,
    urlPoster: "https://image.tmdb.org/t/p/w500/3bhO6vZlXz9fWg0k5n0zJq7zV4j.jpg",
    descricao: "A história de uma poderosa família envolvida no mundo do crime.",
  },
  {
    id: 12,
    titulo: "John Wick",
    genero: "ACAO",
    duracaoMinutos: 101,
    urlPoster: "https://image.tmdb.org/t/p/w500/fZPSd91yGE9fCcCe6OoQr6E3Bev.jpg",
    descricao: "Um ex-assassino de aluguel volta à ação em busca de vingança.",
  },
   {
    id: 13,
    titulo: "A Culpa é das Estrelas",
    genero: "ROMANCE",
    duracaoMinutos: 126,
    urlPoster: "https://image.tmdb.org/t/p/w500/ep7dF4QR4Mm39LI958V0XbwE0hK.jpg",
    descricao: "Dois adolescentes se apaixonam e descobrem juntos o valor da vida.",
  },
   {
    id: 14,
    titulo: "Corra!",
    genero: "SUSPENSE",
    duracaoMinutos: 104,
    urlPoster: "https://image.tmdb.org/t/p/w500/tFXcEccSQMf3lfhfXKSU9iRBpa3.jpg",
    descricao: "Um jovem visita a família de sua namorada e descobre segredos perturbadores.",
  },
];

export const Home = () => {

  const [search, setSearch] = useState("");
  const [selectedGenre, setSelectedGenre] = useState("");
  const [activeIndex, setActiveIndex] = useState (0);

  const featuredMovies = filmes.slice(0, 5);
  const featuredMovie = featuredMovies[activeIndex];

  const filteredFilmes = filmes.filter((filme) => {
  const matchesSearch = filme.titulo.toLowerCase().includes(search.toLowerCase()) || (filme.descricao && filme.descricao.toLowerCase().includes(search.toLowerCase()));
    const matchesGenre = selectedGenre === "" || filme.genero === selectedGenre;


  return matchesSearch && matchesGenre;

  });

  return (
    <div className="container">

      {featuredMovies && (
        <div
        className="featured-banner"
        key={featuredMovies.id}
        style={{backgroundImage: featuredMovie.urlPoster ? `url(${featuredMovie.urlPoster})
        ` : 'none'}}
        >
          <div className="featured-content">
            <span className="badge badge-primary feature-badge">Em Destaque</span>
            <h1 className="featured-title">{featuredMovie.titulo}</h1>
            <p className="featured-desc">
              {featuredMovie.descricao
                ? featuredMovie.descricao.substring(0, 180) + "..."
                : "Sem descricao disponivel."
              }
            </p>

            <div className="featured-actions">
              <span className="featured-meta">
                <strong>Duracao: </strong>{featuredMovie.uracaoMinutos} min

              </span>

            </div>
          </div>


        </div>
      )}
      <div className="page-header catalog-header">
        <h2 className="catalog-title">Nosso catalogo</h2>

        <div className="catalog-filters">
          <div className="filter-search"> 
            <input type="text"
            className="form-control"
            placeholder="Pesquisar filmes por titulo ou descricao..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}/>
            

          </div>
          <div className="filter-genre">
            <select className="form-control"
            value={selectedGenre}
            onChange={(e) => setSelectedGenre(e.target.value)}
            >
              <option value="">Todos os Generos</option>
              {Object.entries(GENERO_LABELS).map(([value, label]) => (
                <option key={value} value={value}>{label}</option>
              ))}

            </select>

          </div>


        </div>
      </div>
      {/* <div className="movie-grid">
        {filmes.map((filme) => (
          <FilmeCard
            key={filme.id}
            titulo={filme.titulo}
            genero={GENERO_LABELS[filme.genero] || filme.genero}
            duracaoMinutos={filme.duracaoMinutos}
            urlPoster={filme.urlPoster}
            descricao={filme.descricao}
          />
        ))}
      </div> */}


      {/* <p>{filmes.length} {filmes.length === 1 ? "filme":"filmes"} em cartaz </p> */}


      {filteredFilmes.length > 0 ? (
  <div className="movie-grid">    

    {filteredFilmes.map((filme) => (
      <FilmeCard
        key={filme.id}
        titulo={filme.titulo}
        genero={GENERO_LABELS[filme.genero] || filme.genero}
        duracaoMinutos={filme.duracaoMinutos}
        urlPoster={filme.urlPoster}
        descricao={filme.descricao}
      />
    ))}

    </div>
 
  ) : (
    <div className="glass home-empty">
      <svg className="home-empty-icon" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round"
        d="M12 9v3.75m9-.75a9 9 0 11-18 0 9 9 0 0118 0zm-9 3.75h.008v.008H12v-.008z" />
    </svg>

    <h3 className="home-empty-title">Nenhum filme encontrado</h3>
    <p className="home-empty-title">Tente alterar os termos da busca ou selecionar outro gênero.</p>

    </div>
  )}
  </div>
  );
};
