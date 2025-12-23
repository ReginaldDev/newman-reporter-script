# 🚀 API Test Automation & Reporting (Newman + Postman)

*[Ler em Português](#-automação-de-testes-de-api--relatórios-newman--postman)*

This project provides a robust automation framework for executing Postman API tests using **Newman**. It features a custom Node.js runner script that allows for dynamic folder execution and generates comprehensive, visual HTML reports.

## ✨ Features

- **Automated Execution:** Run Postman collections directly from the command line.
- **Dynamic Scoping:** Execute the entire regression suite or specific folders/modules (e.g., `"Plates"`, `"Vehicles"`).
- **Visual Reporting:** Generates a rich HTML dashboard using `newman-reporter-htmlextra`.
- **Secure:** Sensitive environment variables and collections are git-ignored to prevent credential leaks.

## 📋 Prerequisites

- **Node.js** (v14 or higher)
- **Git**
- Valid Postman Collection and Environment files.

## 🔧 Installation

1. **Clone the repository:**
   ```bash
   git clone [https://github.com/SeuUsuario/newman-reporter-script.git](https://github.com/SeuUsuario/newman-reporter-script.git)
   cd newman-reporter-script

```

2. **Install dependencies:**
```bash
npm install

```



## ⚙️ Configuration (Crucial Step)

Because this project follows security best practices, the Postman Collection and Environment files are **not included** in the repository (they are listed in `.gitignore`). You must export them manually:

1. **Export your Environment** from Postman and save it in the project root as:
`HML-Authentication.postman_environment.json`
*(Ensure values are synced/shared before exporting)*
2. **Export your Collection (v2.1)** from Postman and save it in the project root.
*Update the filename in `runner.js` if necessary.*

## 🏃‍♂️ Usage

This project uses a smart script (`runner.js`) to handle execution.

**1. Run All Tests (Full Regression):**

```bash
node runner.js

```

**2. Run a Specific Folder:**
If the folder name has no spaces:

```bash
node runner.js Plates

```

If the folder name has spaces (use quotes):

```bash
node runner.js "MS - Finders"

```

**3. Run a Sub-folder (Path):**

```bash
node runner.js "MS - Finders/Vehicles"

```

## 📊 Reports

After execution, the HTML report is automatically generated in the `./relatorios` folder.

* Open the `.html` file in your browser to view the dashboard, request details, and failure logs.

---

# 🇧🇷 Automação de Testes de API & Relatórios (Newman + Postman)

Este projeto fornece uma estrutura robusta para execução automatizada de testes de API do Postman utilizando o **Newman**. Ele possui um script executor personalizado em Node.js que permite a execução dinâmica de pastas e gera relatórios HTML visuais detalhados.

## ✨ Funcionalidades

* **Execução Automatizada:** Rode coleções do Postman via linha de comando.
* **Escopo Dinâmico:** Execute a regressão completa ou apenas pastas/módulos específicos (ex: `"Plates"`, `"Vehicles"`).
* **Relatórios Visuais:** Gera um dashboard HTML rico utilizando `newman-reporter-htmlextra`.
* **Segurança:** Variáveis de ambiente sensíveis e coleções estão no `.gitignore` para evitar vazamento de credenciais.

## 📋 Pré-requisitos

* **Node.js** (v14 ou superior)
* **Git**
* Arquivos de Coleção (Collection) e Ambiente (Environment) do Postman.

## 🔧 Instalação

1. **Clone o repositório:**
```bash
git clone [https://github.com/SeuUsuario/newman-reporter-script.git](https://github.com/SeuUsuario/newman-reporter-script.git)
cd newman-reporter-script

```


2. **Instale as dependências:**
```bash
npm install

```



## ⚙️ Configuração (Passo Importante)

Seguindo as melhores práticas de segurança, os arquivos de teste **não estão incluídos** no repositório (estão listados no `.gitignore`). Você precisa exportá-los manualmente:

1. **Exporte seu Environment** do Postman e salve na raiz do projeto como:
`HML-Authentication.postman_environment.json`
*(Certifique-se de que os valores estão salvos no "Initial Value" ou compartilhados antes de exportar)*
2. **Exporte sua Collection (v2.1)** do Postman e salve na raiz do projeto.
*Atualize o nome do arquivo no `runner.js` se necessário.*

## 🏃‍♂️ Como Usar

O projeto utiliza um script inteligente (`runner.js`) para gerenciar a execução.

**1. Rodar Todos os Testes (Regressão Completa):**

```bash
node runner.js

```

**2. Rodar uma Pasta Específica:**
Se o nome da pasta não tiver espaços:

```bash
node runner.js Plates

```

Se o nome tiver espaços (use aspas):

```bash
node runner.js "MS - Finders"

```

**3. Rodar uma Sub-pasta (Caminho):**

```bash
node runner.js "MS - Finders/Vehicles"

```

## 📊 Relatórios

Após a execução, o relatório HTML é gerado automaticamente na pasta `./relatorios`.

* Abra o arquivo `.html` no seu navegador para ver o dashboard, detalhes das requisições e logs de falhas.

---

*Developed by Reginaldo Junior*

```

```