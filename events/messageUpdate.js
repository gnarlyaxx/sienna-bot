// Configuration
const ADMIN_CHANNEL_ID = '1481583017498513439';

module.exports = {
    name: 'messageUpdate',
    async execute(oldMessage, newMessage) {
        // Ignore bot messages and content-identical updates (e.g., embed only updates)
        if (newMessage.author?.bot || oldMessage.content === newMessage.content) return;

        const adminChannel = newMessage.guild.channels.cache.get(ADMIN_CHANNEL_ID);
        if (!adminChannel) return;

        // Extract metadata
        const author = newMessage.author;
        const username = author?.username || 'Unknown User';
        const userId = author?.id || 'Unknown ID';
        
        // Handle potential empty content (e.g., if message was an image/embed)
        const oldContent = oldMessage.content || '*[Previous content not cached]*';
        const newContent = newMessage.content || '*[Content cleared]*';

        const reportMsg = `\`\`\`fix\n✏️ MESSAGE EDITED\n👤 User    : ${username}\n💬 Channel : ${newMessage.channel.name}\n🔗 Link    : ${newMessage.url}\n\n[BEFORE]:\n${oldContent}\n\n[AFTER]:\n${newContent}\n\`\`\`\n🔍 **Profile Check:** <@${userId}>`;

        return adminChannel.send({ 
            content: reportMsg, 
            allowedMentions: { parse: [] } 
        });
    },
};