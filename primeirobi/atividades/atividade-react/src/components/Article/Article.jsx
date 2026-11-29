import "./Article.css"

export default function Article(props){
    return(
        <article>
            <h2>{props.titulo}</h2>
            <p>{props.articleTxt}</p>
        </article>
    );
}