// Configuration
const REPORT_CHANNEL_ID = '1481563754213675092'; // Tip: Idealnya pindahkan ini ke file .env

module.exports = {
    name: 'voiceStateUpdate',
    async execute(oldState, newState) {
        const guild = newState.guild || oldState.guild;
        const channelTarget = guild.channels.cache.get(REPORT_CHANNEL_ID);

        // Abort if target channel is not found
        if (!channelTarget) return;

        const member = newState.member || oldState.member;
        const { displayName, user: { username, id: userId } } = member;

        // Generate timestamp
        const timestamp = new Intl.DateTimeFormat('id-ID', {
            weekday: 'long', year: 'numeric', month: 'long', day: 'numeric',
            hour: '2-digit', minute: '2-digit', second: '2-digit',
            timeZone: 'Asia/Jakarta', timeZoneName: 'short'
        }).format(new Date());

        const profileCheck = `\n🔍 **Profile Check:** <@${userId}>`;

        // Handle Join
        if (!oldState.channelId && newState.channelId) {
            const msg = `\`\`\`diff\n+ 🟢 JOIN REPORT\n👤 User    : ${displayName} (${username})\n🔊 Channel : ${newState.channel.name}\n📅 Waktu   : ${timestamp}\n\`\`\`${profileCheck}`;
            return channelTarget.send({ content: msg, allowedMentions: { parse: [] } });
        }
        
        // Handle Leave
        if (oldState.channelId && !newState.channelId) {
            const msg = `\`\`\`diff\n- 🔴 LEAVE REPORT\n👤 User    : ${displayName} (${username})\n🔈 Channel : ${oldState.channel.name}\n📅 Waktu   : ${timestamp}\n\`\`\`${profileCheck}`;
            return channelTarget.send({ content: msg, allowedMentions: { parse: [] } });
        }
        
        // Handle Switch
        if (oldState.channelId && newState.channelId && oldState.channelId !== newState.channelId) {
            const msg = `\`\`\`fix\n🟡 SWITCH REPORT\n👤 User    : ${displayName} (${username})\n➡️ Dari    : ${oldState.channel.name}\n🚪 Ke      : ${newState.channel.name}\n📅 Waktu   : ${timestamp}\n\`\`\`${profileCheck}`;
            return channelTarget.send({ content: msg, allowedMentions: { parse: [] } });
        }
    },
};