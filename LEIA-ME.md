# VYVA 2.0 — protótipo navegável

## Como abrir no Mac

1. Extraia o arquivo ZIP no Finder (duplo clique).
2. No VS Code, escolha **Open Folder / Abrir Pasta** e selecione a pasta `VYVA_2_0`.
3. Abra **Terminal → New Terminal**.
4. Execute `npm install` (apenas na primeira vez).
5. Execute `npm run dev`.
6. Abra o endereço mostrado no terminal (normalmente `http://localhost:5173`).

Se a porta 5173 estiver ocupada por um projeto anterior, o Vite escolherá outra. Use o endereço que o terminal mostrar. Para interromper: `Control + C` no terminal.

## O que funciona nesta demonstração

- Boas-vindas, cadastro demonstrativo, login simulado e personalização de interesses e objetivos.
- Navegação completa entre Hoje, Explorar, Amigos e Perfil.
- Desafios, instruções, conclusão, registro de texto e foto opcional.
- Feed vertical, curtidas, comentários e publicação de registros.
- Convites simulados de Fazer Junto e acompanhamento local.
- Busca, filtros, desafios salvos, conquistas, notificações demonstrativas.
- Editar perfil, privacidade, lembretes, aparência clara/escura, ajuda, sair e reiniciar.
- Persistência de dados **no navegador** com localStorage.

## Limites importantes

**Este é um protótipo funcional local, não um app de produção.** Não há contas reais, senha segura, banco de dados, compartilhamento entre dispositivos, mensagens para outros usuários, notificações push ou moderação. Não use senhas verdadeiras. As fotos pequenas ficam no armazenamento local do navegador; não envie fotos sensíveis. Para lançamento público serão necessários autenticação, banco de dados, segurança, políticas de privacidade, moderação e testes.

## Testes recomendados

1. Experimentar sem cadastro → Hoje → Explorar → abrir desafio → Registrar → Concluir → Publicar → Feed.
2. Abrir um desafio → Fazer junto → escolher amigos → criar convite → Registrar.
3. Perfil → Configurações → Editar perfil, Privacidade, Notificações, Aparência, Ajuda.
4. Recarregar a página e conferir persistência local.

## Estrutura

- `src/main.jsx`: telas e interações
- `src/data.js`: desafios, amigos e publicações demonstrativas
- `src/styles.css`: aparência e responsividade
- `index.html`: entrada da aplicação
