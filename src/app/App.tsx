import { Header } from "@/widgets/header";
import { AppRouter } from "./router";

export const App = () => {
  return (
    <div>
      <Header />
      <AppRouter />
    </div>
  );
};