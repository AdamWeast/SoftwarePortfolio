import "./App.css";
import { Routes, Route } from "react-router-dom";
import NavBar from "./components/NavBar";
import Footer from "./components/Footer";
import pages from "./config/PageConfig";

// Defines the application's overall layout and page routing.
function App() {
    return (
        <div className="app-container">
            <NavBar />

            {/* Generate routes from the page configuration */}
            <Routes>
                {pages.map(page => (
                    <Route
                        key={page.path}
                        path={page.path}
                        element={<page.component />}
                    />
                ))}
            </Routes>

            <Footer />
        </div>
    );
}

export default App;