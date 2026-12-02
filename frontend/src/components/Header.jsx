function Header({title, description, children}) {
    return (
        <header>
            <h1>{title}</h1>
            {description && <p>{description}</p>}
            {children}
        </header>
    );
}
export default Header;

