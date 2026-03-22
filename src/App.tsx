import { BrowserRouter, Route, Routes } from "react-router-dom";
import Home from "./pages/Home";
import Counter from "./components/Counter/Counter";
import SpaceMissionForm from "./components/SpaceMissionForm/SpaceMissionForm";
import MainLayout from "./layouts/MainLayout";
import NotFound from "./pages/NotFound";
import Contacts from "./pages/Contacts";
import About from "./pages/About";
import ProfileLayout from "./layouts/ProfileLayout";
import PersonalInfo from "./pages/PersonalInfo";
import Settings from "./pages/Settings";
import ProductPage from "./pages/ProductPage";
import UsersPage from "./pages/UsersPage";
import RegisterPage from "./pages/RegisterPage/RegisterPage";
import LoginPage from "./pages/LoginPage";
import CategoriesPage from "./pages/CategoriesPage";
import { CreateCategoryPage } from "./pages/CreateCategoryPage";
import { AuthProvider } from "./providers/AuthProvider";
import { CartProvider } from "./providers/CartProvider";


function App() {
  return (
    <>
      <BrowserRouter>
        <AuthProvider>
         <CartProvider >
            <Routes>
              <Route path="/" element={<MainLayout />}>
                <Route index element={<Home />} />
                <Route path="/counter" element={<Counter />} />
                <Route path="/space-mission" element={<SpaceMissionForm />} />
                <Route path="/about" element={<About />} />
                <Route path="/contacts" element={<Contacts />} />
                <Route path="/products/:id" element={<ProductPage />} />
                <Route path="/users" element={<UsersPage />} />
                <Route path="/signup" element={<RegisterPage />} />
                <Route path="/signin" element={<LoginPage />} />
                <Route path="/categories" element={<CategoriesPage />} />
                <Route
                  path="/categories/create"
                  element={<CreateCategoryPage />}
                />

                <Route path="/profile" element={<ProfileLayout />}>
                  <Route path="/profile/settings" element={<Settings />} />
                  <Route
                    path="/profile/personal-info"
                    element={<PersonalInfo />}
                  />
                </Route>
                <Route path="*" element={<NotFound />} />
              </Route>
            </Routes>
           </CartProvider>
        </AuthProvider>
       
      </BrowserRouter>
    </>
  );
}

export default App;

// Hero - внутри section
// Buy our unique product
