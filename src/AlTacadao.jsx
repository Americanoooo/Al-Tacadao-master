import './style.css';
import { useState } from 'react';
import { Link } from 'react-router-dom';
import {produtosMock} from"./api-produtos";

function AlTacadao() {
  function formatarPreco(valor, moedaPadrao = 'BRL') {
    const locale = navigator.language;
    return new Intl.NumberFormat(locale, {
      style: 'currency',
      currency: moedaPadrao,
    }).format(valor);
  }

  

  const [produtos] = useState(produtosMock);
  const [carregando] = useState(false);
  const [erro] = useState('');
  const [marcaSelecionada, setMarcaSelecionada] = useState('');
  const [tipoSelecionado, setTipoSelecionado] = useState('');
  const [objetivoSelecionado, setObjetivoSelecionado] = useState('');

  const marcas = [...new Set(produtos.map((produto) => produto.fabricante))];
  const tipos = [...new Set(produtos.map((produto) => produto.tipo))];
  const objetivos = [...new Set(produtos.map((produto) => produto.objetivo))];

  const produtosFiltrados = produtos.filter((produto) => {
    const filtroMarca = marcaSelecionada ? produto.fabricante === marcaSelecionada : true;
    const filtroTipo = tipoSelecionado ? produto.tipo === tipoSelecionado : true;
    const filtroObjetivo = objetivoSelecionado ? produto.objetivo === objetivoSelecionado : true;

    return filtroTipo && filtroObjetivo && filtroMarca;
  });

  if (carregando) return <p>Carregando produtos...</p>;
  if (erro) return <p>Erro: {erro}</p>;

  function mostrarProdutos(lista) {
    return (
      <div id="produtos-container">
        {lista.map((produto) => {
          const precoCredito = produto.precoOpcoes.credito;
          const precoPix = produto.precoOpcoes.pix;

          return (
            <article className="produto-card" key={produto.id}>
              <Link to={`/produto/${produto.id}`}>
                <img src={produto.imagem} alt={produto.nome} />
                <h3>
                  {produto.nome.toUpperCase()} - {produto.fabricante.toUpperCase()}
                </h3>
                <h2>{formatarPreco(precoCredito)}</h2>
                <p>
                  ate <span>3x</span> de <span>{formatarPreco(precoCredito / 3)}</span> sem juros
                </p>
                <p>
                  ou <span>{formatarPreco(precoPix)}</span> via Pix
                </p>
              </Link>
            </article>
          );
        })}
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
                <button type="button" onClick={() => setMarcaSelecionada('')}>
                  Todos
                </button>
              </li>
              {marcas.map((marca) => {
                return (
                  <li key={marca}>
                    <button type="button" onClick={() => setMarcaSelecionada(marca)}>
                      {marca}
                    </button>
                  </li>
                );
              })}
            </ul>
            <button>{marcaSelecionada}</button>
          </div>

          <div className="dropdown">
            <h3>Por Produto</h3>
            <ul className="dropdown-menu" id="dropdown-tipo">
              <li>
                <button type="button" onClick={() => setTipoSelecionado('')}>
                  Todos
                </button>
              </li>
              {tipos.map((tipo) => {
                return (
                  <li key={tipo}>
                    <button type="button" onClick={() => setTipoSelecionado(tipo)}>
                      {tipo}
                    </button>
                  </li>
                );
              })}
            </ul>
            <button>{tipoSelecionado}</button>
          </div>

          <div className="dropdown">
            <h3>Por Objetivo</h3>
            <ul className="dropdown-menu" id="dropdown-objetivo">
              <li>
                <button type="button" onClick={() => setObjetivoSelecionado('')}>
                  Todos
                </button>
              </li>
              {objetivos.map((objetivo) => {
                return (
                  <li key={objetivo}>
                    <button type="button" onClick={() => setObjetivoSelecionado(objetivo)}>
                      {objetivo}
                    </button>
                  </li>
                );
              })}
            </ul>
            <button>{objetivoSelecionado}</button>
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
  );
}

export default AlTacadao;