import { Header } from "@/widgets/header";
import { AppRouter } from "./router";

export const App = () => {
  return (
    <div className="app">
      <Header />
      <main className="content">
        <AppRouter />
      </main>
    </div>
  );
};