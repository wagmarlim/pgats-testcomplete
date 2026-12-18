# PGATS · Automação de Testes Desktop com TestComplete

🇧🇷 [Português](#-português) · 🇺🇸 [English](#-english)

---

## 🇧🇷 Português

Projeto construído ao vivo no **Workshop de Automação de Testes para Aplicações Desktop**, na turma da
**pós-graduação em Automação de Testes de Software (PGATS)**, a convite do **Julio de Lima**.

Ele automatiza um único cenário de negócio de quatro jeitos diferentes, na aplicação de exemplo
**Orders** da SmartBear (Windows Forms):

> Abrir o Orders → criar um novo pedido → verificar que o cliente aparece na lista → fechar sem salvar.

### O que tem aqui

| Item | Tipo | O que mostra |
|---|---|---|
| `KeywordTests/CriarPedido` | Keyword Test | Teste gravado, com *Property Checkpoint* (`wItemCount = 1`) e chamada a um helper |
| `Script/TestePedido` › `criarPedidoMasterCard` | Script JavaScript | O mesmo cenário em código, organizado em **Arrange, Act, Assert** |
| `Script/TestePedido` › `testeCriarPedidoVisa` | Script JavaScript | O cenário em quatro linhas, usando funções auxiliares |
| `Script/Helpers` | Script JavaScript | Funções reaproveitáveis: abrir e fechar o app, preencher o pedido, escolher o cartão, verificar o cliente |
| `KeywordTests/CriarPedido_DDT` | Keyword Test | **Data-Driven Testing** com *Data-Driven Loop* lendo um CSV |
| `Script/TesteDataDriven` › `testeCriarPedidosDoCsv` | Script JavaScript | **Data-Driven Testing** em código, com `DDT.CSVDriver` |
| `NameMapping` | Repositório de objetos | *Mapped Objects* e *Aliases* da aplicação Orders |
| `dados/pedidos.csv` | Massa de dados | 4 pedidos com Visa, MasterCard e American Express |

### Estrutura

```
C:\PGATS\
├── PedidosDesktop.pjs        ← Project Suite
├── PedidosDesktop\           ← Project (.mds, NameMapping, KeywordTests, Script...)
├── dados\
│   └── pedidos.csv           ← massa de dados do Data-Driven Testing
├── .gitignore
└── README.md
```

### Pré-requisitos

- **Windows** (o TestComplete não roda em Mac nem Linux; no Mac, use uma máquina virtual)
- **TestComplete 15** (projeto criado na versão 15.86.10.7 x64), com licença ou trial ativo
- **TestComplete Samples** instalado, que traz a aplicação Orders em:
  `C:\Users\Public\Documents\TestComplete 15 Samples\Desktop\Orders\C#\bin\Release\Orders.exe`
- Para o Data-Driven Testing: **Microsoft Access Database Engine** com a mesma arquitetura (32 ou 64 bits) do TestComplete

### Como rodar

1. Clone o repositório **em `C:\PGATS`**. Os caminhos do Orders (em *TestedApps*) e do CSV são absolutos;
   em outra pasta, ajuste os dois.

   ```bash
   git clone https://github.com/wagmarlim/pgats-testcomplete.git C:/PGATS
   ```

2. Abra o `C:\PGATS\PedidosDesktop.pjs` no TestComplete.
3. Rode um teste: botão direito no Keyword Test ▸ **Run**, ou cursor dentro da função ▸ **Run Current Routine**.
4. Rode o projeto inteiro: botão direito em **PedidosDesktop** ▸ **Run** (usa o *Execution Plan*).

**Pela linha de comando** (para CI, troque `TestComplete.exe` por `TestExecute.exe`):

```bat
"C:\Program Files (x86)\SmartBear\TestComplete 15\x64\Bin\TestComplete.exe" ^
  "C:\PGATS\PedidosDesktop.pjs" ^
  /run /project:PedidosDesktop /exit /SilentMode ^
  /ExportLog:"C:\PGATS\resultados\relatorio.mht"
```

| Código de saída | Significado |
|---|---|
| `0` | Sem erros nem avisos |
| `1` | Houve avisos |
| `2` | Houve erros |
| `3` | O teste não pôde ser executado |

> Enquanto o teste roda, não mexa no mouse nem no teclado: o TestComplete usa o mesmo mouse que você.
> A sessão do Windows precisa estar desbloqueada.

### Conceitos praticados

- Configurações de projeto que mudam o resultado (*Auto-wait timeout*, *On error*, Self-Healing desligado)
- Keyword Tests e checkpoints
- **Name Mapping**: *Mapped Objects* × *Aliases*, propriedades de identificação e **Extended Find**
- Scripts em JavaScript organizados em **Arrange, Act, Assert**
- Funções auxiliares com `module.exports` e `require`
- *Execution Plan*, linha de comando e códigos de saída
- Leitura do log: mensagens, prints e *Call Stack*
- **Data-Driven Testing** com CSV, no Keyword Test e em script

### O que não vai para o Git

O `.gitignore` deixa de fora os logs de execução (`Log/`, `*.tcLogs`), as configurações locais de cada
máquina (`*.tcLS`, `*.tcCFGExtender`) e os backups (`*.bak`, `*.~*`).

### Autor

**Wagner Campos de Lima** · [LinkedIn](https://www.linkedin.com/in/wagnercamposdelima/)

---

## 🇺🇸 English

Project built live during the **Desktop Application Test Automation Workshop**, for the
**graduate program in Software Test Automation (PGATS)**, at the invitation of **Julio de Lima**.

It automates a single business scenario in four different ways, using SmartBear's **Orders** sample
application (Windows Forms):

> Open Orders → create a new order → check that the customer shows up in the list → close without saving.

### What's inside

| Item | Type | What it shows |
|---|---|---|
| `KeywordTests/CriarPedido` | Keyword Test | Recorded test with a *Property Checkpoint* (`wItemCount = 1`) and a call to a helper |
| `Script/TestePedido` › `criarPedidoMasterCard` | JavaScript script | The same scenario in code, organized as **Arrange, Act, Assert** |
| `Script/TestePedido` › `testeCriarPedidoVisa` | JavaScript script | The scenario in four lines, using helper functions |
| `Script/Helpers` | JavaScript script | Reusable functions: open and close the app, fill in the order, pick the card, check the customer |
| `KeywordTests/CriarPedido_DDT` | Keyword Test | **Data-Driven Testing** with a *Data-Driven Loop* reading a CSV |
| `Script/TesteDataDriven` › `testeCriarPedidosDoCsv` | JavaScript script | **Data-Driven Testing** in code, with `DDT.CSVDriver` |
| `NameMapping` | Object repository | *Mapped Objects* and *Aliases* for the Orders app |
| `dados/pedidos.csv` | Test data | 4 orders paid with Visa, MasterCard and American Express |

Names of tests, functions and data are in Portuguese, as taught in class (*pedido* = order,
*cliente* = customer, *cartão* = card, *dados* = data).

### Structure

```
C:\PGATS\
├── PedidosDesktop.pjs        ← Project Suite
├── PedidosDesktop\           ← Project (.mds, NameMapping, KeywordTests, Script...)
├── dados\
│   └── pedidos.csv           ← Data-Driven Testing data
├── .gitignore
└── README.md
```

### Prerequisites

- **Windows** (TestComplete does not run on macOS or Linux; on a Mac, use a virtual machine)
- **TestComplete 15** (project created with version 15.86.10.7 x64), with an active license or trial
- **TestComplete Samples** installed, which provides the Orders app at:
  `C:\Users\Public\Documents\TestComplete 15 Samples\Desktop\Orders\C#\bin\Release\Orders.exe`
- For Data-Driven Testing: **Microsoft Access Database Engine** matching TestComplete's architecture (32 or 64-bit)

### How to run

1. Clone the repository **into `C:\PGATS`**. The paths to Orders (in *TestedApps*) and to the CSV are
   absolute; if you use another folder, update both.

   ```bash
   git clone https://github.com/wagmarlim/pgats-testcomplete.git C:/PGATS
   ```

2. Open `C:\PGATS\PedidosDesktop.pjs` in TestComplete.
3. Run a single test: right-click the Keyword Test ▸ **Run**, or place the cursor inside the function ▸ **Run Current Routine**.
4. Run the whole project: right-click **PedidosDesktop** ▸ **Run** (uses the *Execution Plan*).

**From the command line** (on CI, replace `TestComplete.exe` with `TestExecute.exe`):

```bat
"C:\Program Files (x86)\SmartBear\TestComplete 15\x64\Bin\TestComplete.exe" ^
  "C:\PGATS\PedidosDesktop.pjs" ^
  /run /project:PedidosDesktop /exit /SilentMode ^
  /ExportLog:"C:\PGATS\resultados\relatorio.mht"
```

| Exit code | Meaning |
|---|---|
| `0` | No errors or warnings |
| `1` | Warnings |
| `2` | Errors |
| `3` | The test could not run |

> While tests run, don't touch the mouse or keyboard: TestComplete uses the same mouse you do.
> The Windows session must stay unlocked.

### Concepts practiced

- Project settings that change the outcome (*Auto-wait timeout*, *On error*, Self-Healing turned off)
- Keyword Tests and checkpoints
- **Name Mapping**: *Mapped Objects* vs. *Aliases*, identification properties and **Extended Find**
- JavaScript scripts organized as **Arrange, Act, Assert**
- Helper functions with `module.exports` and `require`
- *Execution Plan*, command line and exit codes
- Reading the test log: messages, screenshots and *Call Stack*
- **Data-Driven Testing** with CSV, both in Keyword Tests and in scripts

### What stays out of Git

The `.gitignore` excludes run logs (`Log/`, `*.tcLogs`), machine-specific settings
(`*.tcLS`, `*.tcCFGExtender`) and backups (`*.bak`, `*.~*`).

### Author

**Wagner Campos de Lima** · [LinkedIn](https://www.linkedin.com/in/wagnercamposdelima/)
