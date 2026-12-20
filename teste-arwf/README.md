# Teste de abertura de link

Pequena página estática para abrir um link manualmente ou executar um teste automático controlado num site próprio/autorizado. O modo automático reutiliza uma aba, espera 60 segundos entre visitas e pára após 20 visitas (ou antes, pelo botão Parar).

## Como usar

1. Abra `index.html` num navegador moderno.
2. Digite um endereço `https://` ou `http://` que você controla ou tem autorização para testar.
3. Para abrir uma vez, clique em **Abrir link**. Para o teste controlado, clique em **Iniciar teste**; o primeiro acesso ocorre imediatamente e os seguintes reutilizam a mesma aba a cada 60 segundos.
4. Clique em **Parar** para terminar antes do limite. Por segurança, cada execução termina automaticamente após 20 visitas.

Também pode servir a pasta com qualquer servidor estático. Por exemplo, com Python instalado:

```bash
python -m http.server 8000
```

Depois abra `http://localhost:8000`.

## Segurança e uso responsável

- Use apenas em sites próprios ou com autorização explícita.
- O endereço do site não está embutido nesta página; escolha conscientemente o destino.
- Navegadores podem bloquear novas abas. A abertura é ligada diretamente ao clique do utilizador.
