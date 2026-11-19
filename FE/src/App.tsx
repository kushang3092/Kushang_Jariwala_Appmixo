import {
  BrowserRouter,
  Routes,
  Route,
  Navigate,
} from "react-router-dom";

import AppLayout from "./components/AppLayout";
import ReviewsPage from "./modules/reviews/pages/ReviewsPage";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<AppLayout />}>
          <Route
            path="/"
            element={<Navigate to="/reviews" replace />}
          />

          <Route
            path="/reviews"
            element={<ReviewsPage />}
          />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;