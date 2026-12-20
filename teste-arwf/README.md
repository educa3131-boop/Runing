# Teste de abertura de link

Pequena página estática para abrir **um único link por clique** e simular ciclos automáticos localmente. A simulação atualiza um contador a cada 20 segundos até você parar; não abre abas nem envia pedidos externos.

## Como usar

1. Abra `index.html` num navegador moderno.
2. Digite um endereço `https://` ou `http://` que você controla ou tem autorização para testar.
3. Clique em **Abrir link**. Se o navegador bloquear a nova aba, permita pop-ups para esta página.

Também pode servir a pasta com qualquer servidor estático. Por exemplo, com Python instalado:

```bash
python -m http.server 8000
```

Depois abra `http://localhost:8000`.

## Segurança e uso responsável

- Use apenas em sites próprios ou com autorização explícita.
- O endereço do site não está embutido nesta página; escolha conscientemente o destino.
- Navegadores podem bloquear novas abas. A abertura é ligada diretamente ao clique do utilizador.
