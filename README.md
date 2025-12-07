# 🤖 Detroir Bot

Um bot Discord poderoso para gerenciamento avançado de cargos e servidores.

## 📋 Características

- **Gerenciamento de Cargos**: Remove automaticamente cargos desnecessários com um único comando
- **Controle de Permissões**: Verifica se o bot tem as permissões necessárias antes de executar ações
- **Logs Detalhados**: Registra todas as ações no console para auditoria
- **Segurança**: Evita deletar cargos importantes e gerenciados

## 🚀 Como Usar

### Pré-requisitos

- Node.js 16+ instalado
- Uma conta Discord e um servidor para testes
- Um token de bot Discord válido

### Instalação

1. Clone o repositório:
```bash
git clone <seu-repositorio>
cd detroir
```

2. Instale as dependências:
```bash
npm install
```

3. Configure seu token:
- Abra o arquivo `index.js`
- Substitua o `TOKEN` pela sua chave de bot Discord

### Iniciando o Bot

```bash
node index.js
```

Você verá no console:
```
✅ Bot ligado como BotName#1234
```

## 📝 Comandos

### !api
Remove todos os cargos gerenciáveis do servidor (exceto os protegidos).

**Uso:**
```
!api
```

**O que acontece:**
1. Verifica se o bot tem permissão de `Gerenciar Cargos`
2. Lista todos os cargos deletáveis
3. Remove cada cargo um por um
4. Registra o progresso no console

**Permissões Necessárias:**
- `Gerenciar Cargos` (Manage Roles)

## 🔒 Segurança

O bot **NÃO deleta:**
- Cargos gerenciados pelo Discord (como o cargo do bot)
- O cargo @everyone
- Cargos que o bot não pode editar

## 📊 Logs

O bot registra:
- ✅ Inicialização do bot
- ⚠️ Execução de comandos
- 🗑️ Cada cargo deletado
- ❌ Erros durante a execução

Exemplo de log:
```
⚠️ COMANDO !api EXECUTADO
Servidor: Meu Servidor
Autor: Usuario#1234
────────────────────────────
🗑️ Deletando cargo: Moderator (123456789)
🗑️ Deletando cargo: Helper (987654321)
✅ Limpeza de cargos finalizada.
```

## 🛠️ Tecnologias

- **Discord.js** v14.25.1 - Biblioteca para interagir com a API do Discord
- **Node.js** - Runtime JavaScript

## ⚙️ Dependências

```json
{
  "discord.js": "^14.25.1"
}
```

## 📄 Estrutura do Projeto

```
detroir/
├── index.js          # Arquivo principal do bot
├── package.json      # Configurações do projeto
└── README.md         # Este arquivo
```

## ⚠️ Aviso Importante

⚠️ **REVOGUE SEU TOKEN IMEDIATAMENTE!**

O token presente no código foi exposto publicamente. Para maior segurança:

1. Acesse [Discord Developer Portal](https://discord.com/developers/applications)
2. Selecione sua aplicação
3. Vá em "Bot" e clique em "Regenerate Token"
4. Use variáveis de ambiente para armazenar o token:

```javascript
require('dotenv').config();
const TOKEN = process.env.DISCORD_TOKEN;
```

## 🐛 Troubleshooting

**Bot não responde aos comandos:**
- Verifique se o bot tem permissão de "Ler Mensagens" no canal
- Verifique se o PREFIX está correto (!api)
- Certifique-se de que o token é válido

**Permissão negada:**
- O bot precisa estar acima dos cargos que deseja deletar
- O bot precisa ter a permissão "Gerenciar Cargos"

## 📞 Suporte

Para dúvidas ou problemas, verifique:
- [Documentação Discord.js](https://discord.js.org/)
- [Discord Developer Portal](https://discord.com/developers/applications)

## 📜 Licença

ISC

---

**Desenvolvido com ❤️ por safadaooofc**
