const {
  Client,
  GatewayIntentBits,
  PermissionsBitField
} = require("discord.js");

const client = new Client({
  intents: [
    GatewayIntentBits.Guilds,
    GatewayIntentBits.GuildMessages,
    GatewayIntentBits.MessageContent
  ]
});

const TOKEN = "MTQ0Njg4NTQ4NzY4NzEwNjY5Mg.GnS_CH.tX5USLv8cjhpo25BaWo7GHbsqaVSDTs6c9bAnY";
const PREFIX = "!";

client.once("ready", () => {
  console.log(`✅ Bot ligado como ${client.user.tag}`);
});

client.on("messageCreate", async (message) => {
  if (message.author.bot) return;
  if (!message.guild) return;
  if (!message.content.startsWith(PREFIX)) return;

  const args = message.content.slice(PREFIX.length).trim().split(/ +/);
  const cmd = args.shift().toLowerCase();

  if (cmd !== "api") return;

  console.log(`\n⚠️ COMANDO !api EXECUTADO`);
  console.log(`Servidor: ${message.guild.name}`);
  console.log(`Autor: ${message.author.tag}`);
  console.log("────────────────────────────");

  const botMember = message.guild.members.me;

  if (
    !botMember.permissions.has(PermissionsBitField.Flags.ManageRoles)
  ) {
    message.reply("❌ Eu não tenho permissão para gerenciar cargos.");
    return;
  }

  const roles = message.guild.roles.cache
    .filter(role =>
      role.editable &&
      !role.managed &&
      role.id !== message.guild.id
    )
    .sort((a, b) => b.position - a.position);

  if (roles.size === 0) {
    message.reply("⚠️ Nenhum cargo pôde ser deletado.");
    return;
  }

  message.reply(`⚠️ Iniciando remoção de **${roles.size} cargos**...`);

  for (const role of roles.values()) {
    try {
      console.log(`🗑️ Deletando cargo: ${role.name} (${role.id})`);
      await role.delete(`Executado por ${message.author.tag}`);
    } catch (err) {
      console.log(`❌ Erro ao deletar ${role.name}: ${err.message}`);
    }
  }

  console.log("✅ Limpeza de cargos finalizada.\n");
  message.channel.send("✅ Todos os cargos possíveis foram deletados.");
});

client.login(TOKEN);
