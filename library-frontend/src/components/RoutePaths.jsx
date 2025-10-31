import { AuthProvider } from "@/contexts/AuthProvider";
import { UIProvider } from "@/contexts/UIContext";
import { MainLayout } from "@/layouts/MainLayout";
import { UserLoginForm } from "@/pages/auth/LoginForm";
import { UserRegisterForm } from "@/pages/auth/UserRegistrationForm";
import WelcomePage from "@/pages/WelcomePage";
import { BrowserRouter, Navigate, Route, Routes } from "react-router";
import HomePage from "./HomePage";
import { BookForm } from "@/pages/BookForm";
import BooksList from "./BooksList";
import AdminPanelPage from "./AdminPage";
import UserManagementPage from "./UserManagementPage";
import UserList from "./UsersList";
import BookListAdmin from "./BookListAdmin";
import { ReviewForm } from "@/pages/ReviewForm";
import GenreListAdmin from "./AdminGenresPage";
import { GenreForm } from "@/pages/GenreForm";
import FavoritesPage from "./FavoriteBooks";
import BookDetailsPage from "@/pages/BookDetailsPage";
import AdminReservationsPage from "@/pages/ReservationAdminPage";
import { EditBookForm } from "@/pages/EditBookForm";
import MyReservationsPage from "./UserReservationsPage";
import { EditGenreForm } from "@/pages/EditGenreForm";

export const RoutePaths = () => {
  return (
    <BrowserRouter>
      <AuthProvider>
        <UIProvider>
          <Routes>
            <Route path="/register" element={<UserRegisterForm />} />
            <Route path="/login" element={<UserLoginForm />} />
            <Route path="/welcome" element={<WelcomePage />} />
            <Route path="/favorites" element={<FavoritesPage />} />
            <Route path="/admin" element={<AdminPanelPage />} />
            <Route path="/bookslist" element={<BooksList />} />
            <Route path="/admin/users" element={<UserManagementPage />} />
            <Route path="/admin/genres" element={<GenreListAdmin />} />
            <Route path="/admin/genres/add" element={<GenreForm />} />
            <Route path="/admin/genres/:genreId" element={<EditGenreForm/>} />
            <Route path="/admin/users/list" element={<UserList />} />
            <Route path="/admin/books" element={<BookListAdmin />} />
            <Route path="/reviews/:bookId" element={<ReviewForm />} />
            <Route path="/books/:bookId" element={<BookDetailsPage />} />
            <Route
              path="/admin/reservationslist"
              element={<AdminReservationsPage />}
            />
            <Route
              path="/admin/books/:bookId/edit"
              element={<EditBookForm />}
            />
            <Route path="/books/add" element={<BookForm />} />
            <Route path="/" element={<MainLayout />}>
              <Route index element={<Navigate to={"/home"} replace />} />
              <Route path="/home" element={<HomePage />} />
              <Route path="/myreservations" element={<MyReservationsPage />} />
              <Route path="/books" element={<BookForm />} />
            </Route>
          </Routes>
        </UIProvider>
      </AuthProvider>
    </BrowserRouter>
  );
};
