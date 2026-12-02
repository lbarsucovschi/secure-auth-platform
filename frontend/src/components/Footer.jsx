function Footer({year, company, author}) {
    return (
        <footer>
            <p>© {year} {company}</p>
            {author && <p>Developed by {author}</p>}
        </footer>
    );
}

export default Footer;


