module.exports = {
    name: 'ready',
    once: true,
    execute(client) {
        console.log(`[SYSTEM] Logged in as ${client.user.tag}`);
        console.log(`[SYSTEM] Bot is online and services are active.`);
    },
};