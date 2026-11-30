# Sense.of.Stock

**Sistema de Gerenciamento e Controle de Estoque**

O **Sense.of.Stock** é um sistema de gerenciamento e controle de estoque desenvolvido como projeto acadêmico. Seu objetivo é oferecer uma solução para organização de produtos, acompanhamento de movimentações e controle de inventário, contribuindo para uma gestão de estoque mais eficiente.

O projeto também tem como propósito aplicar boas práticas de desenvolvimento de software, código limpo, organização arquitetural, versionamento e utilização responsável de Inteligência Artificial como ferramenta de apoio ao desenvolvimento.

## Demonstração

**Aplicação online:** [Acessar Sense.of.Stock](https://sense-of-stock.vercel.app/)

**Repositório:** [GitHub – Sense.of.Stock](https://github.com/joaovictorferreiradelma08-max/Sense.OF.Stock)

O frontend está hospedado na plataforma Vercel.

## Objetivos do projeto

- Desenvolver um sistema para gerenciamento de estoque.
- Facilitar o controle de entradas e saídas de produtos.
- Permitir o acompanhamento das quantidades disponíveis.
- Organizar informações sobre produtos e movimentações.
- Desenvolver uma interface intuitiva e de fácil utilização.
- Aplicar boas práticas de programação e organização de código.
- Utilizar ferramentas de Inteligência Artificial de maneira responsável e documentada.

## Tecnologias utilizadas

### Frontend

- **React:** biblioteca JavaScript para construção de interfaces.
- **TypeScript:** superset do JavaScript que adiciona tipagem estática.
- **Vite:** ferramenta de desenvolvimento e build.
- **CSS:** estilização e organização visual da interface.
- **React Router DOM:** gerenciamento de rotas e navegação.
- **Lucide React:** biblioteca de ícones.

### Backend

- **Node.js:** tecnologia planejada para o desenvolvimento do backend.

### Ferramentas e serviços

- **Git:** controle de versão.
- **GitHub:** hospedagem do repositório e gerenciamento do histórico de desenvolvimento.
- **Vercel:** hospedagem e deploy da aplicação frontend.
- **Visual Studio Code:** ambiente de desenvolvimento.

## Funcionalidades

As funcionalidades previstas para o sistema incluem:

- [ ] Dashboard com indicadores de estoque.
- [ ] Cadastro, edição e consulta de produtos.
- [ ] Registro de entradas de produtos.
- [ ] Registro de saídas de produtos.
- [ ] Controle de inventário físico.
- [ ] Relatórios de movimentações.
- [ ] Gerenciamento de funcionários.
- [ ] Integração com banco de dados.

> O desenvolvimento das funcionalidades ocorre de forma incremental. Os itens serão atualizados conforme forem implementados e testados.

## Estrutura do projeto

```text
Sense.of.Stock/
├── public/
├── src/
│   ├── components/
│   │   └── layout/
│   ├── pages/
│   │   └── Dashboard/
│   ├── routes/
│   ├── services/
│   └── styles/
├── .gitignore
├── index.html
├── package.json
├── package-lock.json
├── tsconfig.json
└── vite.config.ts
```

*Estrutura de referência do frontend, sujeita a alterações durante o desenvolvimento.*

## Instalação e execução

### Pré-requisitos

- Node.js
- npm
- Git

### Clonar o repositório

```bash
git clone https://github.com/joaovictorferreiradelma08-max/Sense.OF.Stock.git
```

### Acessar a pasta

```bash
cd Sense.OF.Stock
```

### Instalar as dependências

```bash
npm install
```

### Executar em ambiente de desenvolvimento

```bash
npm run dev
```

O Vite disponibilizará um endereço local no terminal para acessar a aplicação pelo navegador.

### Gerar versão de produção

```bash
npm run build
```

## Versionamento e padronização de commits

O projeto utiliza Git e GitHub para controle de versão, organização das alterações e acompanhamento da evolução do desenvolvimento.

As mensagens de commit seguem o padrão **Conventional Commits**, utilizando os tipos em inglês e descrições em português.

Exemplos:

| Tipo | Finalidade |
|---|---|
| `feat` | Adição de funcionalidades |
| `fix` | Correção de erros |
| `docs` | Alterações na documentação |
| `style` | Ajustes de formatação e apresentação |
| `refactor` | Reestruturação do código |
| `test` | Implementação ou alteração de testes |
| `chore` | Tarefas de manutenção e configuração |

Exemplo de commit:

```bash
git commit -m "feat: adicionar cadastro de produtos"
```

## Utilização responsável de Inteligência Artificial

A Inteligência Artificial utilizada foi o chatGPT ele foi utilizado como ferramenta de apoio ao processo de desenvolvimento e aprendizagem, auxiliando na compreensão de conceitos técnicos, organização do projeto, identificação de erros e revisão de implementações.

As sugestões geradas pela IA não são consideradas automaticamente corretas. O código proposto é analisado, adaptado, executado e validado pelo desenvolvedor antes de sua utilização.

A responsabilidade pelas decisões técnicas, implementação e validação final permanece com o desenvolvedor.

### Registro de prompts utilizados

Abaixo estão exemplos representativos de solicitações utilizadas durante o desenvolvimento. O registro deve ser atualizado conforme novos prompts forem utilizados.

| Prompt | Finalidade |
|---|---|
| "Estou criando um projeto de contagem e gerenciamento de estoque usando react com typescript e vite para uma atividade da faculdade e eu gostaria de uma sugestão da estruturação do arquivo, lembrando de respeitar o conceito de srp e incluindo no projeto um menu lateral(sidebar) e um cabeçalho." | Organização inicial do projeto |
| "Explique de forma clara e objetiva o conceito do uso de props e da biblioteca de rotas eu preciso que na sua explicação detalhe a estruturação de como é feito o e de que maneira esses dois conceitos interagem com o código." | Aprendizagem dos conceitos |
| "Minha aplicação React está apresentando uma página em branco no localhost. e não está retornando nenhum erro no terminal eu oreciso que você Ajude-me a investigar o problema passo a passo, sem alterar vários arquivos simultaneamente." | Identificação e resolução de erros |
| "Eu preciso que você crie um README para o meu projeto de estoque o arquivo deve obrigatoriamente conter o detalhando de  das funcionalidades do projeto, link de deploy e repositorio do Github e prompts mais importantes que foram usados durante nossa conversa também deve conter a estruturação usada no projeto ." | Criação do README do projeto  |

### Critérios para utilização da IA

- Utilizar a IA como apoio, não como substituta do aprendizado.
- Compreender o código antes de incorporá-lo ao projeto.
- Verificar a compatibilidade das sugestões com as tecnologias utilizadas.
- Testar as implementações antes de considerá-las concluídas.
- Evitar inserir credenciais, senhas ou informações sensíveis nos prompts.
- Manter o registro das principais interações e contribuições da IA.

## Hospedagem

O frontend do Sense.of.Stock está publicado na **Vercel**, permitindo acessar a aplicação por meio de um endereço web.

O deploy será atualizado conforme novas versões forem desenvolvidas e publicadas.

## Status do projeto

**Em desenvolvimento.**

## Licença

Projeto desenvolvido para fins acadêmicos.