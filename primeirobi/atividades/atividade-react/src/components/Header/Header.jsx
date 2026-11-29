import "./header.css"

export default function Header(){
    return(
        <header>
            <div>
                <p className="blogTitle">
                    Gabriel Otávio Blog's
                </p>
                <nav className="headerLinks">
                    <li>Artigo</li>
                    <li>Opinião</li>
                    <li>Redes Sociais</li>
                </nav>
            </div>
        </header>
    );
}