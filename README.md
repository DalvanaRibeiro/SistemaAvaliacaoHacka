# Hackathon Teck+Saúde 2026 — Cadastro simplificado

Sistema React + Vite + Firebase Authentication + Firestore.

## Como executar

```bash
npm install
npm run dev
```

O arquivo `.env` já inclui a configuração Web do projeto Firebase fornecida para esta aplicação. Configurações Web não substituem as regras de segurança. Não coloque credenciais de serviço/Admin SDK no front-end.

## CONFIGURAÇÃO OBRIGATÓRIA (UMA VEZ)

1. No Firebase Console do projeto `tasks-b52c5`, ative **Authentication > Sign-in method > Email/Password**.
2. Ative o **Cloud Firestore**.
3. Copie integralmente `firestore.rules` para **Firestore > Regras** e clique **Publicar**. **Sem esta atualização, o cadastro automático dará acesso negado.**
4. Crie previamente **apenas a conta de coordenação** no Authentication com `admin@hackathon.test` e uma senha privada e forte, antes de disponibilizar o aplicativo. A primeira entrada da coordenação criará o perfil `users/UID` automaticamente. NÃO divulgue essa senha.
5. Cada avaliador abre **Primeiro acesso**, seleciona seu identificador autorizado e cria sua própria senha. O Firebase cria a conta de Authentication; o aplicativo cria o documento `users/UID` automaticamente. Não é necessário criar perfis manualmente.

## Identificadores dos cinco avaliadores

- `avaliador1@hackathon.test`
- `avaliador2@hackathon.test`
- `avaliador3@hackathon.test`
- `avaliador4@hackathon.test`
- `avaliador5@hackathon.test`

Os endereços `.test` são **identificadores fictícios**, não contas Gmail e não recebem mensagens. O Firebase Authentication aceita identificadores nesse formato como e-mail/senha, mas **a recuperação de senha por e-mail não funcionará**. A coordenação pode redefinir senhas no Console do Firebase.

## Segurança importante

- A criação de perfil é restrita pelas regras Firestore aos seis identificadores acima e os campos `role`/`judgeId` são verificados no servidor. Usuários não podem alterar seu papel.
- **ATENÇÃO: o Firebase Authentication permite que a primeira pessoa que conheça um identificador autorizado crie a conta correspondente.** Portanto, **não publique o link do sistema antes que os cinco avaliadores criem seus acessos**, e compartilhe os identificadores individualmente. Para convites verdadeiramente restritos com código de uso único e controle de identidade, é necessário um backend seguro (por exemplo Cloud Functions).
- **Crie a conta admin no Authentication antes de publicar o app**; a interface não permite registrar o admin, mas o e-mail sozinho não impede que terceiros tentem criar essa conta por outros clientes da API. Para segurança reforçada, use controle de provisionamento no backend.
- Não reutilize senhas já compartilhadas em conversas. Cada avaliador deve escolher uma senha privada.
- A operação **Zerar avaliações** exclui todos os documentos em `evaluations`, mas mantém `users` e contas de Authentication. É irreversível; exporte o relatório antes.
- Firestore deve usar as regras incluídas, nunca `allow read, write: if true`.

## Avaliação e ranking

Nove equipes, cinco jurados, onze critérios de 0–10. A coordenação acompanha notas, ranking e prestação de contas em CSV; pódio definitivo apenas após cinco fichas finalizadas por equipe. Empates devem seguir o regulamento do evento.

## Implantação Vercel

Cadastre as variáveis `VITE_FIREBASE_*` no painel do projeto e autorize o domínio em Firebase Authentication > Settings > Authorized domains.
