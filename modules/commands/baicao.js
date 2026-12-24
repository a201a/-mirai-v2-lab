module.exports.config = {
	name: "baicao",
	version: "1.0.4",
	hasPermssion: 0,
	credits: "Mirai Team",
	description: "A group card game with bets",
	commandCategory: "game-mp",
	usages: "[start/join/info/leave]",
	cooldowns: 1
};

module.exports.handleEvent = async ({ event, api, Users }) => {
	const { senderID, threadID, body, messageID } = event;

	if (typeof body == "undefined") return;
	if (!global.moduleData.baicao) global.moduleData.baicao = new Map();
	if (!global.moduleData.baicao.has(threadID)) return;
	var values = global.moduleData.baicao.get(threadID);
	if (values.start != 1) return;

	if (body.indexOf("deal cards") == 0) {
		if (values.chiabai == 1) return;
		for(const key in values.player) {
			const card1 = Math.floor(Math.random() * (9 - 1 + 1)) + 1;
			const card2 = Math.floor(Math.random() * (9 - 1 + 1)) + 1;
			const card3 = Math.floor(Math.random() * (9 - 1 + 1)) + 1;
			var tong = (card1 + card2 + card3);
			if (tong >= 20) tong -= 20;
			if (tong >= 10) tong -= 10;
			values.player[key].card1 = card1;
			values.player[key].card2 = card2;
			values.player[key].card3 = card3;
			values.player[key].tong = tong;
			api.sendMessage(`Your cards: ${card1} | ${card2} | ${card3} \n\nYour total: ${tong}`, values.player[key].id, (error, info) => {
				if (error) api.sendMessage(`Không thể deal cards cho người dùng: ${values.player[key].id}`, threadID)
			});
				
		}
		values.chiabai = 1;
		global.moduleData.baicao.set(threadID, values);
		return api.sendMessage("Cards have been dealt! Everyone has two chances to exchange cards. If you cannot see your cards, check your message requests.", threadID);
	}

	if (body.indexOf("exchange cards") == 0) {
		if (values.chiabai != 1) return;
		var player = values.player.find(item => item.id == senderID);
		if (player.doibai == 0) return api.sendMessage("Bạn đã sử dụng toàn bộ lượt exchange cards", threadID, messageID);
		if (player.ready == true) return api.sendMessage("Bạn đã ready, bạn không thể exchange cards!", threadID, messageID);
		const card = ["card1","card2","card3"];
		player[card[(Math.floor(Math.random() * card.length))]] = Math.floor(Math.random() * (9 - 1 + 1)) + 1;
		player.tong = (player.card1 + player.card2 + player.card3);
		if (player.tong >= 20) player.tong -= 20;
		if (player.tong >= 10) player.tong -= 10;
		player.doibai -= 1;
		global.moduleData.baicao.set(values);
		return api.sendMessage(`Your cards after the exchange: ${player.card1} | ${player.card2} | ${player.card3} \n\nYour total: ${player.tong}`, player.id, (error, info) => {
			if (error) api.sendMessage(`Không thể exchange cards cho người dùng: ${player.id}`, threadID)
		});
	}

	if (body.indexOf("ready") == 0) {
		if (values.chiabai != 1) return;
		var player = values.player.find(item => item.id == senderID);
		if (player.ready == true) return;
		const name = await Users.getNameUser(player.id);
		values.ready += 1;
		player.ready = true;
		if (values.player.length == values.ready) {
			const player = values.player;
			player.sort(function (a, b) { return b.tong - a.tong });

			var ranking = [], num = 1;

			for (const info of player) {
				const name = await Users.getNameUser(info.id);
				ranking.push(`${num++} • ${name} with ${info.card1} | ${info.card2} | ${info.card3} => ${info.tong} points\n`);
			}

			global.moduleData.baicao.delete(threadID);
			return api.sendMessage(`Results:\n\n ${ranking.join("\n")}`, threadID);
		}
		else return api.sendMessage(`Player: ${name} is ready to reveal their cards. Remaining: ${values.player.length - values.ready} players have not revealed their cards`, event.threadID);
	}
	
	if (body.indexOf("nonready") == 0) {
		const data = values.player.filter(item => item.ready == false);
		var msg = [];

		for (const info of data) {
			const name = global.data.userName.get(info.id) || await Users.getNameUser(info.id);
			msg.push(name);
		}
		if (msg.length != 0) return api.sendMessage("Players who are not ready: " + msg.join(", "), threadID);
		else return;
	}
}

module.exports.run = async ({ api, event, args }) => {
	var { senderID, threadID, messageID } = event;

	threadID = String(threadID);
	senderID = String(senderID);
	
	if (!global.moduleData.baicao) global.moduleData.baicao = new Map();
	var values = global.moduleData.baicao.get(threadID) || {};

	switch (args[0]) {
		case "create":
		case "-c": {
			if (global.moduleData.baicao.has(threadID)) return api.sendMessage("A card game table is already open in this group", threadID, messageID);
			global.moduleData.baicao.set(event.threadID, { "author": senderID, "start": 0, "chiabai": 0, "ready": 0, player: [ { "id": senderID, "card1": 0, "card2": 0, "card3": 0, "doibai": 2, "ready": false } ] });
			return api.sendMessage("Your card game table was created! To join, enter baicao join.", threadID, messageID);
		}
		
		case "join":
		case "-j": {
			if (!values) return api.sendMessage("There is no active card game table. Create one using baicao create.", threadID, messageID);
			if (values.start == 1) return api.sendMessage("The card game has already started.", threadID, messageID);
			if (values.player.find(item => item.id == senderID)) return api.sendMessage("You have already joined this card game!", threadID, messageID);
			values.player.push({ "id": senderID, "card1": 0, "card2": 0, "card3": 0, "tong": 0, "doibai": 2, "ready": false });
			global.moduleData.baicao.set(threadID, values);
			return api.sendMessage("You joined the game successfully!", threadID, messageID);
		}

		case "leave":
		case "-l": {
			if (typeof values.player == "undefined") return api.sendMessage("There is no active card game table. Create one using baicao create.", threadID, messageID);
			if (!values.player.some(item => item.id == senderID)) return api.sendMessage("You have not joined this group's card game!", threadID, messageID);
			if (values.start == 1) return api.sendMessage("The card game has already started.", threadID, messageID);
			if (values.author == senderID) {
				global.moduleData.baicao.delete(threadID);
				api.sendMessage("The table owner has left, so the table will be closed!", threadID, messageID);
			}
			else {
				values.player.splice(values.player.findIndex(item => item.id === senderID), 1);
				api.sendMessage("You have left this card game!", threadID, messageID);
				global.moduleData.baicao.set(threadID, values);
			}
			return;
		}

		case "start":
		case "-s": {
			if (!values) return api.sendMessage("There is no active card game table. Create one using baicao create.", threadID, messageID);
			if (values.author !== senderID) return api.sendMessage("You are not the table owner and cannot start the game.", threadID, messageID);
			if (values.player.length <= 1) return api.sendMessage("No other players have joined your table. Invite someone to join by entering baicao join.", threadID, messageID);
			if (values.start == 1) return api.sendMessage("The table owner has already started the game.", threadID, messageID);
			values.start = 1;
			return api.sendMessage("Your card game has started.", threadID, messageID);
		}

		case "info":
		case "-i": {
			if (typeof values.player == "undefined") return api.sendMessage("There is no active card game table. Create one using baicao create.", threadID, messageID);
			return api.sendMessage(
				"=== Card Game Table ===" +
				"\n- Table owner: " + values.author +
				"\n- Total players: " + values.player.length + " players"
			, threadID, messageID);
		}

		default: {
			return global.utils.throwError(this.config.name, threadID, messageID);
		}
	}
}