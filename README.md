# Registros de Uso de IA

## 📖 Descrição

Desenvolvido para atender a uma demanda de pesquisa da Faculdade de Jaguariúna, este sistema tem como objetivo catalogar e monitorar o uso de Inteligência Artificial em empresas, escolas e outros setores.

A aplicação registra as finalidades, tecnologias utilizadas, níveis de risco e necessidade de revisão humana, oferecendo uma visão organizada sobre a utilização dessas tecnologias.

O projeto foi desenvolvido em aula visando ao estudo e ao desenvolvimento de habilidades no curso de **Desenvolvimento de Sistemas SENAI**.

---

## 📊 Diagramas

### Diagrama de Classes

Representa as classes do sistema, seus atributos e relacionamentos.

![Diagrama de Classes](mer_der_uso_ia.png)

### Diagrama MER / DER

Representa as entidades `usuario` e `usoia`, seus atributos e o relacionamento entre elas no banco de dados.

![Diagrama MER DER](mer_der_logico.png)

---

## 🛠️ Tecnologias Utilizadas

- Node.js
- Express
- MariaDB / MySQL
- MySQL2
- CORS
- JavaScript
- Thunder Client / Postman / Insomnia
- Draw.io
- Visual Studio Code

---

## ⚙️ Funcionalidades

- **RF001:** CRUD de usuários.
- **RF002:** Login de usuários.
- **RF003:** CRUD de registros de uso de Inteligência Artificial.
- **RF004:** Resumo da quantidade de registros por nível de risco: Alto, Médio e Baixo.

---

## 🚀 Passo a Passo para Testar

1. Instalar o Node.js e o XAMPP.
2. Iniciar o MySQL pelo XAMPP.
3. Abrir o phpMyAdmin.
4. Executar o script SQL localizado em `db/script.sql`.
5. Abrir o terminal na pasta do projeto.
6. Instalar as dependências:

   ```bash
   npm install
   ```

7. Iniciar o servidor:

   ```bash
   npm run dev
   ```

8. Acessar a rota inicial pelo navegador:

   ```text
   http://localhost:3000
   ```

---

## 🧪 Prints dos Testes (Thunder Client)

### 1. Teste da rota inicial

Verifica se o servidor está funcionando corretamente.

![Teste da rota inicial](teste_inicial.png)

### 2. Cadastrar usuário

Verifica se é possível cadastrar um novo usuário no sistema.

![Cadastrar usuário](cadastrar.png)

### 3. Listar usuários

Verifica se os usuários cadastrados são retornados corretamente.

![Listar usuários](listar.png)

### 4. Listar riscos

Verifica o resumo da quantidade de registros classificados nos níveis de risco Alto, Médio e Baixo.

![Listar riscos](riscos.png)

### 5. Testar login

Verifica se o usuário consegue realizar login utilizando suas credenciais.

![Testar login](testar_login.png)

---
