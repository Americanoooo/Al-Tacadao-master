import './style.css';
import { useState } from 'react';






function AlTacadao() {


  

   function formatarPreco(valor, moedaPadrao="BRL"){
        const locale = navigator.language;
        return new Intl.NumberFormat(locale, {
            style: "currency",
            currency: moedaPadrao
        }).format(valor);
    }
  const  produtosMock = [
    {
      id: 1,
      nome: "Creatina Monohidratada",
      tipo: "Creatina",
      objetivo: "recuperação muscular",
      preco: 79.9,
      precoOpcoes: { credito: 79.9, creditoParcelado: 84.9, pix: 75.9 },
      imagem:
        "https://images.tcdn.com.br/img/img_prod/920697/tasty_whey_3w_900g_adaptogen_837_1_b6f504579c487c3def19678b05c70098.jpeg",
      fabricante: "Adaptogen Science",
      descricao: "recuperação muscular",
    },
    {
      id: 2,
      nome: "100% Whey Protein",
      tipo: "Whey Protein",
      objetivo: "ganho de massa muscular",
      preco: 99.9,
      precoOpcoes: { credito: 99.9, creditoParcelado: 106.9, pix: 94.9 },
      imagem:
        "https://images.tcdn.com.br/img/img_prod/920697/tasty_whey_3w_900g_adaptogen_837_1_b6f504579c487c3def19678b05c70098.jpeg",
      fabricante: "Max Titanium",
      descricao: "ganho de massa muscular",
    },
    {
      id: 3,
      nome: "Pre-Treino Insano",
      tipo: "Pré Treino",
      objetivo: "mais energia no treino",
      preco: 89.9,
      precoOpcoes: { credito: 89.9, creditoParcelado: 95.9, pix: 85.9 },
      imagem:
        "https://images.tcdn.com.br/img/img_prod/920697/tasty_whey_3w_900g_adaptogen_837_1_b6f504579c487c3def19678b05c70098.jpeg",
      fabricante: "New Millen",
      descricao: "mais energia no treino",
    },
    {
      id: 4,
      nome: "BCAA 2400",
      tipo: "BCAA",
      objetivo: "recuperação muscular",
      preco: 54.9,
      precoOpcoes: { credito: 54.9, creditoParcelado: 58.9, pix: 52.9 },
      imagem:
        "https://images.tcdn.com.br/img/img_prod/920697/tasty_whey_3w_900g_adaptogen_837_1_b6f504579c487c3def19678b05c70098.jpeg",
      fabricante: "Integralmedica",
      descricao: "recuperação muscular",
    },
    {
      id: 5,
      nome: "Glutamina Powder",
      tipo: "Glutamina",
      objetivo: "recuperação muscular",
      preco: 64.9,
      precoOpcoes: { credito: 64.9, creditoParcelado: 69.9, pix: 61.9 },
      imagem:
        "https://images.tcdn.com.br/img/img_prod/920697/tasty_whey_3w_900g_adaptogen_837_1_b6f504579c487c3def19678b05c70098.jpeg",
      fabricante: "Growth Supplements",
      descricao: "recuperação muscular",
    },
    {
      id: 6,
      nome: "Hipercalorico Mass Gainer",
      tipo: "Hipercalórico",
      objetivo: "ganho de massa muscular",
      preco: 119.9,
      precoOpcoes: { credito: 119.9, creditoParcelado: 129.9, pix: 113.9 },
      imagem:
        "https://images.tcdn.com.br/img/img_prod/920697/tasty_whey_3w_900g_adaptogen_837_1_b6f504579c487c3def19678b05c70098.jpeg",
      fabricante: "Black Skull",
      descricao: "ganho de massa muscular",
    },
    {
      id: 7,
      nome: "Termogenico Black Burn",
      tipo: "Termogênico",
      objetivo: "emagrecimento",
      preco: 69.9,
      precoOpcoes: { credito: 69.9, creditoParcelado: 74.9, pix: 65.9 },
      imagem:
        "https://images.tcdn.com.br/img/img_prod/920697/tasty_whey_3w_900g_adaptogen_837_1_b6f504579c487c3def19678b05c70098.jpeg",
      fabricante: "Dark Lab",
      descricao: "emagrecimento",
    },
    {
      id: 8,
      nome: "Multivitaminico Daily",
      tipo: "Multivitamínico",
      objetivo: "recuperação muscular",
      preco: 49.9,
      precoOpcoes: { credito: 49.9, creditoParcelado: 54.9, pix: 46.9 },
      imagem:
        "https://images.tcdn.com.br/img/img_prod/920697/tasty_whey_3w_900g_adaptogen_837_1_b6f504579c487c3def19678b05c70098.jpeg",
      fabricante: "Dux Nutrition",
      descricao: "recuperação muscular",
    },
  ];
  const [produtos] = useState(produtosMock);
  const [carregando] = useState(false);
  const [erro] = useState("");
  const [marcaSelecionada, setMarcaSelecionada] = useState("");
  const [tipoSelecionado, setProdutoSelecionado]=useState("")
  const [objetivoSelecionado, setObjetivoSelecionado]= useState("")

    /*useEffect(()=>{
      async function buscarProdutos() {
        try{
          setCarregando(true);
          setErro("");

          const resposta = await fetch("");
          if (!resposta.ok){
            throw new Error("Não foi possivel buscar os produtos");
          }
          const dados = await resposta.json();
          setProdutos(dados);
        } catch(err){
          setErro(err.message);

        } finally{
          setCarregando(false);
        }
        
      }
      buscarProdutos();
        }, []);
 */


const marcas = [... new Set(produtos.map((produto)=>
            produto.fabricante
            ))]
const tipo = [... new Set(produtos.map((produto)=>
            produto.tipo
            ))]
const descricao = [... new Set(produtos.map((produto)=>
            produto.descricao
            ))]

 const produtosFiltrados = produtos.filter((produto)=>{
  const filtroMarca = marcaSelecionada? produto.fabricante ===marcaSelecionada: true;
  const filtroTipo = tipoSelecionado? produto.tipo ===tipoSelecionado: true;
  const filtroObjetivo = objetivoSelecionado? produto.objetivo === objetivoSelecionado: true;
      return filtroTipo && filtroObjetivo && filtroMarca;
})
            if (carregando) return <p>Carregando produtos...</p>;
            if (erro) return <p>Erro: {erro}</p>;

            function mostrarProdutos(lista){
              return(
              <div id="produtos-container">
            {lista.map((produto) => {
              const precoCredito = produto.precoOpcoes.credito;
              const precoPix = produto.precoOpcoes.pix;

              return (
                <article className="produto-card" key={produto.id}>
                  <a href="#">
                    <img src={produto.imagem} alt={produto.nome} />
                    <h3>{produto.nome.toUpperCase()} - {produto.fabricante.toUpperCase()}</h3>
                    <h2>{formatarPreco(precoCredito)}</h2>
                    <p>ate <span>3x</span> de <span>{formatarPreco(precoCredito / 3)}</span> sem juros</p>
                    <p>ou <span>{formatarPreco(precoPix)}</span> via Pix</p>
                  </a>
                </article>
              );
            })}


          </div>
              );
     
}
  return (
    <div className='atacadao-root'>
      
        
      
      <header>
        <nav className="nav-logo">
          <a href="produtos.html">
            <img src="/logo.png" alt="Logo do Al Tacadão" />
          </a>
          <input type="text" placeholder="Digite o que você procura" />
          <div className="nav-div">
            <a href="#"><img src="/comunicacao.png" alt="" />Dúvidas</a>
            <a href="#"><img src="/formato-de-coracao.png" alt="" />Favoritos</a>
            <a href="#"><img src="/bolsa-de-compras.png" alt="" />Pedidos</a>
            <a href="#"><img src="/do-utilizador.png" alt="" />Minha Conta</a>
          </div>
        </nav>
      </header>

      <main>
        <div className="menu-nav">
          
          <div className="dropdown">
            <h3>Por Marca</h3>
            <ul className="dropdown-menu" id="dropdown-marca">
              <li>
              <button type="button" onClick={() => setMarcaSelecionada("")}>
              Todos
              </button>
                </li>
                      {marcas.map((marca)=>{
                        return (
                          <li key={marca}>
                            <button type="button" onClick={() => setMarcaSelecionada(marca)}>
                            {marca}
                          </button>
                            </li>
                              )})}
            </ul>
            
           
          </div>

          <div className="dropdown">
            <h3>Por Produto</h3>
            <ul className="dropdown-menu" id="dropdown-tipo">
              <li>
                <button type='button' onClick={()=> setProdutoSelecionado("")}>
                  Todos
                </button>
              </li>
            {tipo.map((tipo)=>{
              return (<li key={tipo}>
                <button type='button' onClick={() => setProdutoSelecionado(tipo)}>
              {tipo}
              </button>
              </li>
            )})}
            </ul>
          </div>

          <div className="dropdown">
            <h3>Por Objetivo</h3>
            <ul className="dropdown-menu" id="dropdown-objetivo">
              <li>
                <button onClick={()=> setObjetivoSelecionado("")}>
                  Todos
                </button>
              </li>
            {descricao.map((objetivo)=>{
              return (<li key={objetivo}>
                <button type='button' onClick={() => setObjetivoSelecionado(objetivo)}>
              {objetivo}
              </button>
              </li>
            )})}
            </ul>
          </div>
        </div>

        <div className="banner">
          <img src="/banner.png" alt="Banner" />
        </div>

        <section>
          <h1>Mais Vendidos</h1>
          
          {mostrarProdutos(produtosFiltrados)}
        </section>
      </main>

      <footer>
        <div className="titulo-footer">
          <h3>Categorias</h3>
          <div className="footer-categoria">
            <a href="#">Por Produto</a>
            <a href="#">Por Marca</a>
            <a href="#">Por Objetivo</a>
            <a href="#">Whey</a>
          </div>
        </div>

        <div className="titulo-footer">
          <h3>Contato</h3>
          <div className="footer-categoria">
            <a href="#">Fale Conosco</a>
            <a href="#">Como Comprar</a>
            <a href="#">Meios de pagamento</a>
            <a href="#">Política de Privacidade</a>
            <a href="#">Política de Trocas e Devoluções</a>
          </div>
        </div>

        <div className="titulo-footer">
          <h3>Sobre a loja</h3>
          <div className="footer-categoria">
            <p>Al Tacadão</p>
            <p>Horário de Atendimento</p>
            <p>Seg. a Sex: das 9h às 19h</p>
            <p>Sab.: das 9h às 16h</p>
            <p>WhatsApp</p>
            <p>(15) 99767-2269</p>
          </div>
        </div>
      </footer>
     
    </div>
  )
}

export default AlTacadao