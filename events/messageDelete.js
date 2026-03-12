// Configuration
const ADMIN_CHANNEL_ID = '1481583017498513439';

module.exports = {
    name: 'messageDelete',
    async execute(message) {
        // Ignore bot messages
        if (message.author?.bot) return;

        const adminChannel = message.guild.channels.cache.get(ADMIN_CHANNEL_ID);
        if (!adminChannel) return;

        // Extract metadata
        const author = message.author;
        const username = author?.username || 'Unknown User';
        const userId = author?.id || 'Unknown ID';
        
        // Handle potential empty content or uncached messages
        const content = message.content || '*[Content unavailable or media-only]*';

        const reportMsg = `\`\`\`diff\n- 🗑️ MESSAGE DELETED\n👤 User    : ${username}\n💬 Channel : ${message.channel.name}\n\n[DELETED CONTENT]:\n${content}\n\`\`\`\n🔍 **Profile Check:** <@${userId}>`;

        return adminChannel.send({ 
            content: reportMsg, 
            allowedMentions: { parse: [] } 
        });
    },
};