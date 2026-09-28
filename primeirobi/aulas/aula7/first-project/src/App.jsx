import "./App.css"
import Header from "./components/Header";

export default function App( ){
  const qtdPosts = 6;
  const hab = true;



  return(
    <main id="container">

      <Header habilitado={hab} quantidadePosts={qtdPosts} />
      <section>
        <h1>Nossos últimos posts</h1>
        <article>
          <h1>Flamengo 2x1 Curintia</h1>
          <p>Nos 45 do segundo tempo a lenda fez um golaço</p>
        </article>
        
        <article>
          <h1>Flamengo 2x1 Curintia</h1>
          <p>Nos 45 do segundo tempo a lenda fez um golaço</p>
        </article>

        <article>
          <h1>Flamengo 2x1 Curintia</h1>
          <p>Nos 45 do segundo tempo a lenda fez um golaço</p>
        </article>

        <article>
          <h1>Torneiras 3x2 LDU</h1>
          <p>Devin não conseguiu resolver os problemas do time</p>
        </article>

      </section>
    </main>
  )
}