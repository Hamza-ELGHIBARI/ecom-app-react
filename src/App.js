import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import PublicRoutes from "./router/PublicRoutes";
import AdminRoutes from "./router/AdminRoutes";
import ClientRoutes from "./router/ClientRoutes";
import NotFound from "./pages/public/NotFound";
import DeliveryRoutes from "./router/DeliveryRoutes";


function App() {
  return (
    <Router>
      <Routes>
        {/* Routes publiques (monter les routes publiques sur "/*" pour les routes relatives) */}
        <Route path="/*" element={<PublicRoutes />} />

        {/* Routes Admin */}
        <Route path="/admin/*" element={<AdminRoutes />} />

        {/* Routes Client */}
        <Route path="/client/*" element={<ClientRoutes />} />

        {/* Routes Livraison */}
        <Route path="/delivery/*" element={<DeliveryRoutes />} />

        {/* 404 Not Found */}
        <Route path="*" element={<NotFound />} />
      </Routes>
    </Router>
  );
}

export default App;
