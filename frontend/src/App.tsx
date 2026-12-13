import { Navigate, Route, Routes } from "react-router-dom";

import LandingPage from "./pages/LandingPage";
import StudioLayout from "./layouts/StudioLayout";
import StudioHomePage from "./pages/StudioHomePage";
import SignInPage from "./pages/SignInPage";
import ProtectedRoute from "./components/ProtectedRoute";
import CreateCapsulePage from "./pages/CreateCapsulePage";
import CoverStepPage from "./pages/CoverStepPage";
import MyCapsulesPage from "./pages/MyCapsulesPage";
import RecipientStepPage from "./pages/RecipientStepPage";
import OccasionStepPage from "./pages/OccasionStepPage";
import ChooseWorldPage from "./pages/ChooseWorldPage";
import MemoryStudioPage from "./pages/MemoryStudioPage";


function App() {
return ( <Routes>
<Route path="/" element={<LandingPage />} />
<Route path="/sign-in" element={<SignInPage />} />


  <Route element={<ProtectedRoute />}>
    <Route path="/studio" element={<StudioLayout />}>
      <Route index element={<StudioHomePage />} />

      <Route
        path="capsules/new"
        element={<CreateCapsulePage />}
      />

      <Route
        path="capsules/:id/cover"
        element={<CoverStepPage />}
      />

      <Route path="capsules" element={<MyCapsulesPage />} />
      <Route
  path="capsules/:id/recipient"
  element={<RecipientStepPage />}
/>

<Route path="capsules/:id/world" element={<ChooseWorldPage />} />

<Route path="capsules/:id/occasion" element={<OccasionStepPage />} />
<Route
  path="capsules/:id/memories"
  element={<MemoryStudioPage />}
/>

      <Route
        path="settings"
        element={<div className="kept-page">Settings</div>}
      />
    </Route>
  </Route>

  <Route path="*" element={<Navigate to="/" replace />} />
</Routes>

);
}

export default App;
