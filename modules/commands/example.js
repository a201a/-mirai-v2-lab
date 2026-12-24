module.exports.config = {
	name: "nameCommand", // Command name used to invoke this command
	version: "version", // Module version
	hasPermssion: 0/1/2, // Required permission level: 0 for all members, 1 for group administrators and above, 2 for bot admins/owners
	credits: "Name need credit", // Credit the module author
	description: "Describe the command here", // Detailed command description
	commandCategory: "group", // Command category: system, other, game-sp, game-mp, random-img, edit-img, media, economy, ...
	usages: "[option] [text]", // Command usage
	cooldowns: 5, // Cooldown before a user can run the command again
	dependencies: {
		"packageName": "version"
	}, //List external module packages here; they will be installed automatically when the command loads.
	envConfig: {
		//Set up all module environment variables here, such as API keys.
	}
};

module.exports.languages = {
	"vi": {
		//Do whatever you need here ¯\_(ツ)_/¯ 
	},
	"en": {
		//Do whatever you need here ¯\_(ツ)_/¯ 
	}
}

module.exports.onLoad = function ({ configValue }) {
	//Do whatever you need here ¯\_(ツ)_/¯ 
}

module.exports.handleReaction = function({ api, event, models, Users, Threads, Currencies, handleReaction, models }) {
	//Do whatever you need here ¯\_(ツ)_/¯ 
}

module.exports.handleReply = function({ api, event, models, Users, Threads, Currencies, handleReply, models }) {
	//Do whatever you need here ¯\_(ツ)_/¯ 
}

module.exports.handleEvent = function({ event, api, models, Users, Threads, Currencies }) {
	//Do whatever you need here ¯\_(ツ)_/¯ 
}

module.exports.handleSedule = function({ event, api, models, Users, Threads, Currencies, scheduleItem }) {
	//Do whatever you need here ¯\_(ツ)_/¯ 
}

module.exports.run = function({ api, event, args, models, Users, Threads, Currencies, permssion }) {
	//Do whatever you need here ¯\_(ツ)_/¯ 
}