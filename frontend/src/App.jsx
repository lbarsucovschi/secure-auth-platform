import Header from "./components/Header.jsx";
import Footer from "./components/Footer.jsx";
import Counter from "./components/Counter.jsx";

function App() {
    return (
        <>
            <Header
                title="Secure Auth Platform"
                description="Secure Auth Platform"
            />

            <main>
                <h2>Welcome!</h2>
                <p>Your secure authentication journey starts here.</p>

                <button>Sign In</button>
                <button>Sign Up</button>

                <Counter/>
            </main>

            <Footer
                year={2026}
                company="Secure Auth Platform"
                author="Leonid"
            />
        </>
    );
}

export default App;
