import { createRoot } from "react-dom/client";

import "./index.css";
import "./style/main.scss";
import App from "./App.tsx";
import { AlertProvider } from "./provider/AlertProvider.tsx";
import { Provider } from "react-redux";
import { persistor, store } from "./store/store.ts";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { PersistGate } from "redux-persist/integration/react";

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      refetchOnWindowFocus: false,
      retry: 1,
    },
  },
});

createRoot(document.getElementById("root")!).render(
  <AlertProvider>
    <Provider store={store}>
      <PersistGate loading={null} persistor={persistor}>
        <QueryClientProvider client={queryClient}>
          <App />
        </QueryClientProvider>
      </PersistGate>
    </Provider>
  </AlertProvider>,
);
