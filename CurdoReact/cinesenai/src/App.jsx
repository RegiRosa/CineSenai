// function App () {
//   const titulo = "Cinesenai";
//   const ano = 2026;
//   const duracaoMinutos = 166;

//   return (
//     <>
//     <h1 className="titulo">{titulo}</h1>
//     <p style={{color: "gray"}}>Em cartaz desde {ano}</p>
//     <p>Duna dura {Math.floor(duracaoMinutos / 60)} h{duracaoMinutos % 60}</p>
//     <input type = "text"/>
//     </>
//   )
// }

// export default App;
import { BrowserRouter, Routes, Route} from "react-router-dom";
import { Navbar } from "./components/Navbar";
import {Home} from "./pages/Home";
import {Rodape} from "./components/Rodape";
import DetalheFilme from "./pages/DetalheFilme";
import Login from "./pages/Login";
import { AuthProvider } from "./context/AuthContext";
import {Sessoes} from "./pages/Sessoes";



// export default App; //main recebe essa informação

function App(){
  return (
 
  <BrowserRouter>
  <AuthProvider>
      <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/filmes/:id" element={<DetalheFilme />} />
          <Route path="*" element={<Home />} />
          <Route path="/login" element={<Login />} />
          <Route path="/sessoes" element={<Sessoes />} />

        </Routes>

    <Rodape />
      </AuthProvider>
    </BrowserRouter>
  );
}

export default App;