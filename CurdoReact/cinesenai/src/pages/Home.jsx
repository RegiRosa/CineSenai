import "./Home.css";
import { FilmeCard } from "../components/FilmeCard";
import { useEffect, useState, useState} from "react";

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


export const Home = () => {

  const [search, setSearch] = useState("");
  const [selectedGenre, setSelectedGenre] = useState("");
  const [activeIndex, setActiveIndex] = useState (0);

  const [filmes, setFilmes] = useState([]);

  useEffect(() => {
    fetch("/api/filmes")
    .then((resposta) => resposta.json())
    .then((dados) => setFilmes(dados));
  }, []);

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
