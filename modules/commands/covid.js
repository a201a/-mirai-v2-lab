module.exports.config = {
	name: "covid",
	version: "1.0.3",
	hasPermssion: 0,
	credits: "Mirai Team",
	description: "Get information about the COVID-19 situation",
	commandCategory: "other",
	cooldowns: 5,
	dependencies: {
		"axios": ""
	}
};

module.exports.languages = {
	"vi": {
		"return": "====== Worldwide ======\n😷 Infected: %1\n💚 Recovered: %2\n💀 Deaths: %3\n====== Vietnam ======\n😷 Infected: %4\n💚 Recovered: %5\n💀 Deaths: %6\n📰 Latest news: %7\nData last updated at: %8 (UTC+7)"
	},
	"en": {
		"return": "====== World ======\n😷 Cases: %1\n💚 Recovered: %2\n💀 Deaths: %3\n====== VietNam ======\n😷 Cases: %4\n💚 Recovered: %5\n💀 Deaths: %6\n📰 News: %7\nData is updated at: %8 (UTC +7)"
	}
}

module.exports.run = async function({ api, event, getText }) {
	const axios = global.nodemodule["axios"];
	let data = (await axios.get('https://www.spermlord.ga/covid')).data;
	return api.sendMessage(getText("return", data.thegioi.nhiem, data.thegioi.hoiphuc, data.thegioi.tuvong, data.vietnam.nhiem, data.vietnam.hoiphuc, data.vietnam.tuvong, data.tintuc, data.updatedAt), event.threadID, event.messageID);
}