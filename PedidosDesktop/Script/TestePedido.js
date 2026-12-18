const helpers = require("Helpers");

function criarPedidoMasterCard()
{
  // Arrange: abrir o app
  Log.Message("Abrindo a aplicação orders")
  TestedApps.Orders.Run();
  let orders = Aliases.Orders;
  let mainForm = orders.MainForm;
  
  // Act: preencher e confirmar o pedido
  Log.Message("Abrindo um novo pedido")
  mainForm.MainMenu.Click("Orders|New order...");
  let orderForm = orders.OrderForm;
  let groupBox = orderForm.Group;
  
  Log.Message("Preenchendo o pedido de Bruno Lima")
  groupBox.ProductNames.ClickItem("ScreenSaver");
  groupBox.Quantity.wValue = 2;
  groupBox.Date.wDate = "2026-12-16";
  groupBox.Customer.SetText("Bruno Lima");
  groupBox.Street.SetText("Av. Paulista, 1000");
  groupBox.City.SetText("Sao Paulo");
  groupBox.State.SetText("SP");
  groupBox.Zip.SetText("01310");
  
  Log.Message("Preenchendo o pagamento com o cartão Mastercard")
  groupBox.MasterCard.ClickButton();
  groupBox.CardNo.SetText("5555555555554444");
  groupBox.ExpDate.wDate = "2030-12-16";
  
  Log.Message("Confirmando o pedido")
  orderForm.ButtonOK.ClickButton();
  
  // Assert: verificar o pedido na lista
  Log.Message("Verificando se o pedido de Bruno Lima está na lista")
  let lista = Aliases.Orders.MainForm.OrdersView;
  aqObject.CheckProperty(lista, "wItemCount", cmpEqual, 1)
  
  let cliente = lista.wItem(0,0);
  if (cliente == "Bruno Lima")
    Log.Checkpoint("Cliente 'Bruno Lima' está na lista")
  else
    Log.Error("Esperava 'Bruno Lima' na lista, mas encontrou'" + cliente + "'");
  
  // Cleanup: fechar o app sem salvar
  Log.Message("fechar o app sem salvar")
  mainForm.Close();
  orders.dlgConfirmation.btnN_o.ClickButton();
}

function testeCriarPedidoVisa()
{
  let pedido = {
    produto: "MyMoney",
    quantidade: 1,
    cliente: "Carla Mendes",
    rua: "Rua XV de Novembro, 50",
    cidade: "Curitiba",
    estado: "PR",
    cep: "80020",
    cartao: "Visa",
    numeroCartao: "4111111111111111"
  };

  helpers.abrirOrders();
  helpers.preencherPedido(pedido);
  helpers.verificarClienteNaLista(pedido.cliente);
  helpers.excluirPedido(pedido.cliente);
  helpers.fecharOrdersSemSalvar();
}
