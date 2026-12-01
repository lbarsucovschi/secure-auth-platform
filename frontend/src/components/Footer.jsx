function Footer({year, company, author}) {
    return (
        <footer>
            <p>© {year} {company}</p>
            <p>Developed by {author}</p>
        </footer>
    );
}

export default Footer;


