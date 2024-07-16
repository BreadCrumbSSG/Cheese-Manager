const { Events } = require('discord.js');
// const got = require("got")
const automeme = require('../AutoMeme'); // Required to gain access to the AutoMeme function

module.exports = {
	name: Events.ClientReady,
	once: true,
	execute(client) {
		automeme() //Actives the AutoMeme function to start posting meme in your desired channel automatically
		console.log(`Ready! Logged in as ${client.user.tag}`);
	},
};