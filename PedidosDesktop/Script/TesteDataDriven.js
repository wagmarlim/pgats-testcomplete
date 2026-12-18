const helpers = require("Helpers");

function testeCriarPedidosDoCsv()
{
  let driver = DDT.CSVDriver("C:\\PGATS\\dados\\pedidos.csv");
  helpers.abrirOrders();

  try
  {
    while (!driver.EOF())
    {
      let pedido = {
        produto:      driver.Value("Produto"),
        quantidade:   driver.Value("Quantidade"),
        cliente:      driver.Value("Cliente"),
        rua:          driver.Value("Rua"),
        cidade:       driver.Value("Cidade"),
        estado:       driver.Value("Estado"),
        cep:          driver.Value("CEP"),
        cartao:       driver.Value("Cartao"),
        numeroCartao: driver.Value("NumeroCartao")
      };

      helpers.preencherPedido(pedido);
      helpers.verificarClienteNaLista(pedido.cliente);

      driver.Next();   // próxima linha do CSV
    }
  }
  finally
  {
    // Sempre roda, mesmo se houver erro: libera o arquivo e fecha o app
    DDT.CloseDriver(driver.Name);
    helpers.fecharOrdersSemSalvar();
  }
}