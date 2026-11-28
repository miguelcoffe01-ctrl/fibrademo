# Sálvia Fibra — landing page demonstrativa

Projeto estático de demonstração para um provedor de internet fictício. A marca, os planos, as velocidades e os diferenciais são ilustrativos. Não existe contratação, serviço ou empresa real por trás desta página.

## 1. Rodar localmente no Debian

O projeto usa apenas HTML, CSS e JavaScript nativos. Não precisa instalar Node.js, frameworks ou dependências.

1. Extraia o arquivo ZIP.
2. Abra o terminal dentro da pasta `salvia-fibra-demo`.
3. Execute:

```bash
python3 -m http.server 8000
```

4. No navegador, acesse:

```text
http://localhost:8000
```

Para encerrar o servidor, volte ao terminal e pressione `Ctrl+C`.

**Importante:** não abra o `index.html` com duplo clique (`file://`). A consulta de cobertura usa `fetch()` para ler `data/estados.txt`, então a página precisa ser servida por HTTP, mesmo que seja apenas localmente.

## 2. Atualizar os estados atendidos

Edite este arquivo:

```text
data/estados.txt
```

Adicione um estado por linha. Exemplo:

```text
Pernambuco
São Paulo
Mato Grosso do Sul
Rio Grande do Norte
```

Salve o arquivo e faça uma nova consulta na página. A lista é buscada novamente a cada envio do formulário, com cache desativado, então não é necessário reiniciar o servidor nem recompilar o projeto.

A comparação ignora:

- Letras maiúsculas ou minúsculas;
- Acentos;
- Espaços extras no começo, no fim ou repetidos entre palavras.

Por exemplo, `SAO PAULO`, `São Paulo` e `  sao   paulo ` correspondem ao mesmo estado. Digite o nome completo; siglas como `PE` não são convertidas automaticamente.

Linhas vazias são ignoradas. Linhas iniciadas por `#` são comentários e também são ignoradas.

## 3. Publicar

O projeto pode ser hospedado como site estático. Não há etapa de build. A pasta contém configurações de cabeçalhos para:

- **Vercel:** `vercel.json`;
- **Netlify:** `_headers`.

Envie a pasta do projeto para o serviço escolhido e publique como site estático, usando a raiz do projeto como diretório de publicação.

Os cabeçalhos adicionam Content Security Policy, bloqueio de iframe, proteção contra MIME sniffing, política de referenciador, restrições a APIs do navegador e HSTS para publicação HTTPS. A página também tem uma CSP via meta tag como camada adicional, mas cabeçalhos HTTP são a proteção preferível em produção.

## 4. Segurança e privacidade

- Não há backend, banco de dados, login, cookies, analytics ou bibliotecas de terceiros.
- O estado digitado é comparado no navegador e não é enviado para outro serviço nem armazenado.
- A saída do formulário é inserida como texto (`textContent`), nunca interpretada como HTML.
- O JavaScript valida o formato e o tamanho da entrada.
- A lista `data/estados.txt` é pública por natureza. Não coloque dados privados, credenciais ou informações de clientes nela.
- A lista é apenas uma demonstração de cobertura. Não representa consulta a uma rede real, endereço ou viabilidade técnica de instalação.

Nenhum site pode ser declarado “100% seguro”. Ao conectar domínio, hospedagem e serviços reais, revise as configurações do provedor de hospedagem, mantenha o conteúdo atualizado e teste os cabeçalhos no ambiente publicado.

## 5. Estrutura de arquivos

```text
salvia-fibra-demo/
├── index.html
├── styles.css
├── script.js
├── README.md
├── vercel.json
├── _headers
├── assets/
│   └── favicon.svg
└── data/
    └── estados.txt
```

## 6. Personalização antes de vender

Troque a marca fictícia, textos, velocidades, planos, CTAs e lista de cobertura pelos dados autorizados do provedor contratante. Antes da publicação comercial, combine com o cliente quem manterá a lista de cobertura e se ela continuará sendo um TXT ou será substituída por uma integração oficial. Não use números de velocidade, garantias, depoimentos ou selos sem comprovação e aprovação do cliente.
