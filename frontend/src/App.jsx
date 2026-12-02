import Header from "./components/Header.jsx";
import Footer from "./components/Footer.jsx";
import Counter from "./components/Counter.jsx";
import RegisterForm from "./components/RegisterForm.jsx";

function App() {
    return (
        <div className="registration-page">
            <Header title="Secure Auth Platform">
                <button type="button" disabled>Sign in</button>
            </Header>

            <main>
                <RegisterForm/>
                <Counter/>
            </main>

            <Footer
                year={2026}
                company="Secure Auth Platform"
            />
        </div>
    );
}

export default App;
