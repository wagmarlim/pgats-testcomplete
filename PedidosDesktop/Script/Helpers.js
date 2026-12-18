// ===== Ciclo de vida da aplicação ===========================================

function fecharOrdersSeAberto()
{
  // Garante um estado limpo: encerra qualquer Orders que tenha sobrado
  let processo = Sys.WaitProcess("Orders", 1000);
  if (processo.Exists)
  {
    Log.Warning("O Orders já estava aberto. Encerrando antes do teste.");
    processo.Terminate();
  }
}

function abrirOrders()
{
  fecharOrdersSeAberto();
  Log.Message("Abrindo a aplicação Orders");
  TestedApps.Orders.Run();
}

function fecharOrdersSemSalvar()
{
  let orders = Aliases.Orders;
  orders.MainForm.Close();

  // A pergunta "salvar?" só aparece se houve alteração
  let confirmacao = orders.WaitAliasChild("dlgConfirmation", 3000);
  if (confirmacao.Exists)
    confirmacao.btnN_o.ClickButton();
}

// ===== Ações de negócio =====================================================

// Etapa 9: extraída de preencherPedido para ser usada também no Keyword Test
function selecionarCartao(tipoCartao)
{
  let grupo = Aliases.Orders.OrderForm.Group;

  // Procura o botão pelo texto: funciona mesmo que ele não esteja mapeado
  let botao = grupo.FindChild("WndCaption", tipoCartao, 1);
  if (!botao.Exists)
  {
    Log.Error("Tipo de cartão não encontrado: " + tipoCartao);
    return;
  }
  botao.ClickButton();
}

/**
 * Abre o formulário de novo pedido, preenche e confirma com OK.
 * @param pedido objeto com: produto, quantidade, cliente, rua, cidade,
 *               estado, cep, cartao, numeroCartao
 */
function preencherPedido(pedido)
{
  Log.AppendFolder("Criando pedido para " + pedido.cliente);

  let orders = Aliases.Orders;
  orders.MainForm.MainMenu.Click("Orders|New order...");

  let grupo = orders.OrderForm.Group;
  grupo.ProductNames.ClickItem(pedido.produto);
  grupo.Quantity.wValue = aqConvert.StrToInt(aqConvert.VarToStr(pedido.quantidade));
  grupo.Customer.SetText(pedido.cliente);
  grupo.Street.SetText(pedido.rua);
  grupo.City.SetText(pedido.cidade);
  grupo.State.SetText(pedido.estado);
  grupo.Zip.SetText(aqConvert.VarToStr(pedido.cep));

  selecionarCartao(pedido.cartao);

  grupo.CardNo.SetText(aqConvert.VarToStr(pedido.numeroCartao));

  Log.Picture(orders.OrderForm.Picture(), "Formulário preenchido");
  orders.OrderForm.ButtonOK.ClickButton();

  Log.PopLogFolder();
}

// ===== Verificações =========================================================

function verificarClienteNaLista(nomeCliente)
{
  let lista = Aliases.Orders.MainForm.OrdersView;

  for (let i = 0; i < lista.wItemCount; i++)
  {
    if (lista.wItem(i, 0) == nomeCliente)
    {
      Log.Checkpoint("Cliente '" + nomeCliente + "' encontrado na linha " + i);
      return true;
    }
  }

  Log.Error("Cliente '" + nomeCliente + "' NÃO está na lista de pedidos");
  return false;
}

// ===== Exercício extra (etapa 6.5) ==========================================

function excluirPedido(nomeCliente)
{
  let orders = Aliases.Orders;
  let lista = orders.MainForm.OrdersView;

  lista.ClickItem(nomeCliente);
  orders.MainForm.MainMenu.Click("Orders|Delete order");

  // A confirmação de exclusão precisa estar no Name Mapping. Grave-a uma vez
  // ou mapeie com "Map Object From Screen" e ajuste o nome abaixo.
  let confirmacao = orders.WaitAliasChild("dlgConfirmation", 3000);
  if (confirmacao.Exists)
  
    confirmacao.btnSim.ClickButton(); // confira o nome no Name Mapping: o "No" foi mapeado como btnN_o

  for (let i = 0; i < lista.wItemCount; i++)
  {
    if (lista.wItem(i, 0) == nomeCliente)
    {
      Log.Error("O pedido de '" + nomeCliente + "' continua na lista após a exclusão");
      return false;
    }
  }
  Log.Checkpoint("Pedido de '" + nomeCliente + "' excluído");
  return true;
}

module.exports.abrirOrders = abrirOrders;
module.exports.fecharOrdersSemSalvar = fecharOrdersSemSalvar;
module.exports.selecionarCartao = selecionarCartao;
module.exports.preencherPedido = preencherPedido;
module.exports.verificarClienteNaLista = verificarClienteNaLista;
module.exports.excluirPedido = excluirPedido;
