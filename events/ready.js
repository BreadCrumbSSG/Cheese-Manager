const { Events, ActivityType } = require('discord.js');
const automeme = require('../AutoMeme'); // Required to gain access to the AutoMeme function
const express = require('express');
const app = express()
const port = 20006;

app.get('/', (req, res) => {
	res.status(200).send('Cheese Manager is Online!');
})

app.listen(port, () => {
	console.log(`Cheese Manager Bot is listening at http://localhost:${port}`);
})

module.exports = {
	name: Events.ClientReady,
	once: true,
	execute(client) {
		automeme() //Actives the AutoMeme function to start posting meme in your desired channel automatically
		console.log(`Ready! Logged in as ${client.user.tag}`);
	},
};