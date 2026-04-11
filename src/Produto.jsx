import { Link, useParams } from "react-router-dom";
import { produtosMock } from "./api-produtos";
import "./style.css";
import { useNavigate } from "react-router-dom";
import { useState } from "react";

function Produto() {
  const [saborSelecionado, setSaborSelecionado] = useState(null);
  const navigate = useNavigate();
  const { id } = useParams();
  const marcas = [...new Set(produtosMock.map((p) => p.marca))];
  const tipos = [...new Set(produtosMock.map((p) => p.tipo))];
  const objetivos = [...new Set(produtosMock.map((p) => p.objetivo))];
  const produto = produtosMock.find((item) => item.id === Number(id));

 


  function formatarPreco(valor, moedaPadrao = "BRL") {
    const locale = navigator.language;
    return new Intl.NumberFormat(locale, {
      style: "currency",
      currency: moedaPadrao,
    }).format(valor);
  }

  if (!produto) {
    return (
      <div className="atacadao-root">
        <main>
          <section>
            <h1>Produto nao encontrado</h1>
            <Link to="/">Voltar para o catalogo</Link>
          </section>
        </main>
      </div>
    );
  }

  function produtoCard(produto) {

    return (
      <div className="produto-pg2">
        <div>
          <img src={produto.imagem} alt="" />
        </div>
        <div className="produto-pg2-pc">

        
        <h1>
          {produto.nome.toUpperCase()} - {produto.fabricante.toUpperCase()}
        </h1>
        <p>Codigo: {produto.id}</p>
        <div style={{ display: "flex", flexDirection: "column" ,gap: "15px" }}>

           {produto.sabores && produto.sabores.length > 0 && (
        <div className="botao-pg2-sabores">
          {produto.sabores.map((sabor) => (
            <button key={sabor} onClick={()=> setSaborSelecionado(sabor)}
            className={saborSelecionado ===sabor ? "sabor-borda" : ""}> 
            {sabor} 
            </button>
          ))}
        </div>
       )}

          <p>
            <strong>{formatarPreco(produto.preco)}</strong>{" "}
          </p>
          <p>
            até <strong>3x</strong> de{" "}
            <strong>
              {formatarPreco(produto.precoOpcoes.creditoParcelado / 3)}
            </strong>
          </p>
          <p>
            ou <strong>{formatarPreco(produto.precoOpcoes.pix)} </strong>via Pix
          </p>
        </div>
       
      
        <input type="number" />
        <button className="botao-comprar">Comprar</button>
      </div>
      </div>
    );
  }

  return (
    <div className="atacadao-root">
      <header>
        <nav className="nav-logo">
          <Link to="/">
            <img src="/logo.png" alt="Logo do Al Tacadão" />
          </Link>
          <input type="text" placeholder="Digite o que você procura" />
          <div className="nav-div">
            <a href="#">
              <img src="/comunicacao.png" alt="" />
              Dúvidas
            </a>
            <a href="#">
              <img src="/formato-de-coracao.png" alt="" />
              Favoritos
            </a>
            <a href="#">
              <img src="/bolsa-de-compras.png" alt="" />
              Pedidos
            </a>
            <a href="#">
              <img src="/do-utilizador.png" alt="" />
              Minha Conta
            </a>
          </div>
        </nav>
      </header>

      <main>
        <div className="menu-nav">
          <div className="dropdown">
            <h3>Por Marca</h3>
            <ul className="dropdown-menu" id="dropdown-marca">
              <li>
                <button type="button">Todos</button>
              </li>
              {marcas.map((marca) => {
                return (
                  <li key={marca}>
                    <button type="button" onClick={() => navigate("/")}>
                      {marca}
                    </button>
                  </li>
                );
              })}
            </ul>
          </div>

          <div className="dropdown">
            <h3>Por Produto</h3>
            <ul className="dropdown-menu" id="dropdown-tipo">
              <li>
                <button type="button" onClick={() => navigate("/")}>
                  Todos
                </button>
              </li>
              {tipos.map((tipo) => {
                return (
                  <li key={tipo}>
                    <button type="button">{tipo}</button>
                  </li>
                );
              })}
            </ul>
          </div>

          <div className="dropdown">
            <h3>Por Objetivo</h3>
            <ul className="dropdown-menu" id="dropdown-objetivo">
              <li>
                <button type="button">Todos</button>
              </li>
              {objetivos.map((objetivo) => {
                return (
                  <li key={objetivo}>
                    <button type="button" onClick={() => navigate("/")}>
                      {objetivo}
                    </button>
                  </li>
                );
              })}
            </ul>
          </div>
        </div>

        {produtoCard(produto)}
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
  );
}

export default Produto;
