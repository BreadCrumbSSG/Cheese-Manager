const discord = require ("discord.js");
const urllib = require('urllib');
const { WebhookClient, EmbedBuilder } = require("discord.js"); // This is required for the Webhook Client to work
const webhookClient = new WebhookClient({ id: '1260386608830742650', token: 'THhbujCQWQmGJoNjvGOIBGQgraacq44V9_5suqEYbm-D9jTAA0eJC135aV_FxETDlhYh' }); // Both ID and token are from your Webhook, so copy the link on to a web browser and search for them.

const got = require("fix-esm").require("got");
// Instructions for 'got' to work without error:
// 1. First, try to clear the npm cache with: npm cache clean --force
// 2. Remove all node_modules folders from the application
// 3. Remove the package-lock.json file from the application
// 4. Install packages again by using the command npm install
// 5. Start the application using npm start

let time = 300000; // Time in ms, 1000 ms = 1 second.

// const data = '';

// urllib.request('https://www.reddit.com/r/meme/random/.json', function(err, data) {
//     if (err) {
//         throw err;
//     } else {
//         return data;
//     }
// })

module.exports = () => {
    setInterval(function autoMeme() {
        const memeEmbed = new EmbedBuilder() // creating an embed
        got('https://www.reddit.com/r/meme/random/.json').then(response => { // getting the link that have the memes
            let content = JSON.parse(response.body); // setting the json file that have the memes
            let permalink = content[0].data.children[0].data.permalink; // https://reddit/(this is the permalink) [URL]
            let memeURL = `https://reddit.com${permalink}`; // getting the meme URL
            let memeImage = content[0].data.children[0].data.url; // getting the meme image
            let memeTitle = content[0].data.children[0].data.title; // getting the meme Title
            memeEmbed.setTitle(`${memeTitle}`) // the title will be ${memeTitle}
            memeEmbed.setURL(`${memeURL}`) // Getting the URL of the meme in the embed
            memeEmbed.setImage(memeImage) // Getting the image in the embed
            memeEmbed.setColor(0x0099FF) // Getting a random embed color
            memeEmbed.setFooter({ text: 'AutoMeme Bot, posts every ' + (time / 60000) + ' minutes.' })
            webhookClient.send({
                embeds: [memeEmbed]
            })
        })
    }, time)
}