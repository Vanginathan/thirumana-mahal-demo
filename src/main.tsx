import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { ConvexProvider, ConvexReactClient } from "convex/react";
import { HelmetProvider } from "react-helmet-async";
import { LanguageProvider } from "./contexts/LanguageContext";
import App from "./App";
import "./index.css";

const queryClient = new QueryClient();
const convex = new ConvexReactClient(import.meta.env.VITE_CONVEX_URL as string);

createRoot(document.getElementById("root")!).render(
    <StrictMode>
        <HelmetProvider>
            <ConvexProvider client={convex}>
                <QueryClientProvider client={queryClient}>
                    <LanguageProvider>
                        <BrowserRouter>
                            <App />
                        </BrowserRouter>
                    </LanguageProvider>
                </QueryClientProvider>
            </ConvexProvider>
        </HelmetProvider>
    </StrictMode>,
);