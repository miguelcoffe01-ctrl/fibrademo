# Notas de segurança

Este é um front-end estático demonstrativo. Ele não autentica usuários, não recebe pedidos de instalação e não armazena dados pessoais.

## Limites importantes

- `data/estados.txt` é servido publicamente; só deve conter nomes de estados.
- A checagem representa correspondência textual com uma lista, não geolocalização nem confirmação técnica de cobertura.
- O arquivo deve continuar no mesmo domínio da página para respeitar a política de mesma origem.
- Para produção, configure os cabeçalhos HTTP do host e use HTTPS.
- Se futuramente forem adicionados formulários de contato, pagamentos, contas ou dados de endereço, será necessária uma análise de segurança específica; este projeto não implementa esses recursos.
