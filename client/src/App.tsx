import { BrowserRouter } from "react-router-dom";
import { Toaster } from "react-hot-toast";
import { SidebarProvider } from "./components/layout/SidebarContext";
import QueryProvider from "./providers/QueryProvider";
import { AuthProvider } from "./features/auth/context/AuthContext";
import AppRoutes from "./routes/AppRoutes";

function App() {
  return (
    <QueryProvider>
      <BrowserRouter>
        <AuthProvider>
          <SidebarProvider>
            <AppRoutes />

            <Toaster
              position="top-right"
              toastOptions={{
                duration: 3500,
                style: {
                  background: "#FFFFFF",
                  color: "#17182B",
                  border: "1px solid #EEEAFB",
                  borderRadius: "16px",
                  padding: "14px 18px",
                  fontSize: "13px",
                  fontWeight: 500,
                },
              }}
            />
          </SidebarProvider>
        </AuthProvider>
      </BrowserRouter>
    </QueryProvider>
  );
}

export default App;