import { Routes, Route, Navigate } from 'react-router-dom';
import { ResultsProvider } from './context/ResultsContext';
import Layout from './components/Layout';
import FauveQuizLayout from './components/fauve/FauveQuizLayout';
import Landing from './pages/Landing';
import Home from './pages/Home';
import QuizGods from './pages/QuizGods';
import QuizOrgs from './pages/QuizOrgs';
import Result from './pages/Result';
import SharedResult from './pages/SharedResult';
import MapaMundi from './pages/MapaMundi';
import Profecias from './pages/Profecias';
import Estatisticas from './pages/Estatisticas';

function App() {
  return (
    <ResultsProvider>
      <Routes>
        <Route path="/" element={<Landing />} />
        <Route
          path="/quizes"
          element={
            <FauveQuizLayout sair="Voltar ao início" largura="max-w-5xl">
              <Home />
            </FauveQuizLayout>
          }
        />
        <Route
          path="/quiz/deuses"
          element={
            <FauveQuizLayout titulo="Seu parente divino">
              <QuizGods />
            </FauveQuizLayout>
          }
        />
        <Route
          path="/quiz/organizacoes"
          element={
            <FauveQuizLayout titulo="Sua organização">
              <QuizOrgs />
            </FauveQuizLayout>
          }
        />
        <Route
          path="/resultado"
          element={
            <FauveQuizLayout sair="Voltar ao início">
              <Result />
            </FauveQuizLayout>
          }
        />
        <Route
          path="/resultado/:kind/:slug"
          element={
            <FauveQuizLayout sair="Voltar ao início">
              <SharedResult />
            </FauveQuizLayout>
          }
        />
        <Route
          path="/estatisticas"
          element={
            <FauveQuizLayout sair="Voltar ao início">
              <Estatisticas />
            </FauveQuizLayout>
          }
        />
        <Route path="/mapa" element={<MapaMundi />} />
        <Route
          path="/profecias"
          element={
            <Layout>
              <Profecias />
            </Layout>
          }
        />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </ResultsProvider>
  );
}

export default App;
