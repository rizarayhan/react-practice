import UserList from "./components/UserList";
import TodoApp from "./components/TodoApp";
import UserSearch from "./components/UserSearch";
import { BrowserRouter, Route, Routes } from "react-router";
import ProductList from "./components/ProductList";
import ShoppingCart from "./components/ShoppingCart";
import SearchUsers from "./components/SearchUsers";
import AppUser from "./components/UserListRender";

const App = () => {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="user-list" element={<UserList />} />
        <Route path="todo" element={<TodoApp />} />
        <Route path="user-search" element={<UserSearch />} />
        <Route path="product-list" element={<ProductList />} />
        <Route path="shopping-cart" element={<ShoppingCart />} />
        <Route path="search-users" element={<SearchUsers />} />
        <Route path="user-list-render" element={<AppUser />} />
      </Routes>
    </BrowserRouter>
  );
};

export default App;
