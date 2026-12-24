module.exports.config = {
    name: "fishing",
    version: "1.0.1",
    hasPermssion: 0,
    credits: "Mirai Team",
    description: "Go fishing right in your group",
    commandCategory: "game-mp",
    usages: "help",
    cooldowns: 0,
    dependencies: {
        "fs-extra": "",
        "path": "",
        "moment-timezone": "",
        "semver": ""
    }
}

module.exports.onLoad = async function () {
    const _0x2308=['\x70\x61\x74\x68','\x64\x61\x74\x61','\x3d\x3d\x3d\x3d\x3d\x3d\x3d\x20\x4b\x48','\x37\x34\x33\x37\x47\x59\x6a\x49\x47\x44','\x6d\x6f\x64\x75\x6c\x65\x73','\x46\x69\x73\x68\x69\x6e\x67\x44\x61\x74','\x31\x36\x38\x39\x35\x32\x37\x4e\x54\x73\x64\x55\x55','\x73\x65\x6d\x76\x65\x72','\x6e\x6f\x64\x65\x6d\x6f\x64\x75\x6c\x65','\x70\x61\x72\x73\x65','\x6e\x61\x6d\x65','\x20\x43\x48\x4f\x20\x53\x4f\x55\x52\x43','\x66\x73\x2d\x65\x78\x74\x72\x61','\x76\x65\x72\x73\x69\x6f\x6e','\x52\x4f\x44\x44\x41\x54\x41','\x61\x73\x73\x65\x74\x73','\x66\x69\x73\x68\x44\x61\x74\x61','\x72\x6f\x64\x44\x61\x74\x61','\x31\x35\x39\x31\x32\x32\x32\x46\x65\x73\x54\x76\x41','\x64\x69\x72\x44\x61\x74\x61','\x75\x6e\x64\x65\x66\x69\x6e\x65\x64','\u00d4\x4e\x47\x20\x48\u1ed6\x20\x54\x52\u1ee2','\x46\x49\x53\x48\x44\x41\x54\x41','\x63\x6f\x6e\x66\x69\x67','\x31\x32\x33\x35\x36\x33\x32\x47\x71\x51\x76\x4d\x53','\x31\x31\x39\x34\x31\x32\x37\x68\x4b\x66\x59\x45\x48','\x31\x36\x37\x75\x43\x44\x71\x6c\x4c','\x63\x6f\x6e\x66\x69\x67\x4d\x6f\x64\x75','\x75\x74\x69\x6c\x73','\x31\x33\x30\x35\x31\x33\x37\x52\x52\x4a\x64\x6e\x5a','\x31\x2e\x32\x2e\x31\x30','\x3d\x3d\x3d\x3d\x3d\x3d\x3d','\x33\x36\x34\x36\x35\x32\x30\x75\x56\x49\x76\x4e\x73'];(function(_0x591223,_0x2a336c){function _0x11e237(_0x17743d,_0x2686cd){return _0x4338(_0x2686cd- -0x4c,_0x17743d);}while(!![]){try{const _0x12118e=-parseInt(_0x11e237(0x136,0x126))+parseInt(_0x11e237(0x122,0x11b))+-parseInt(_0x11e237(0x127,0x121))+-parseInt(_0x11e237(0x127,0x130))+parseInt(_0x11e237(0x11b,0x122))+-parseInt(_0x11e237(0x113,0x123))*parseInt(_0x11e237(0x11c,0x12d))+parseInt(_0x11e237(0x134,0x129));if(_0x12118e===_0x2a336c)break;else _0x591223['push'](_0x591223['shift']());}catch(_0x115a2f){_0x591223['push'](_0x591223['shift']());}}}(_0x2308,0x193752+-0x1942d+-0x8febb));const {mkdirSync,existsSync,readFileSync}=global[_0x26f4c3(0x492,0x49d)][_0x26f4c3(0x471,0x480)],{join}=global[_0x26f4c3(0x48c,0x49d)][_0x26f4c3(0x494,0x495)],semver=global['\x6e\x6f\x64\x65\x6d\x6f\x64\x75\x6c\x65'][_0x26f4c3(0x48d,0x49c)],dirmain=join(global['\x63\x6c\x69\x65\x6e\x74']['\x6d\x61\x69\x6e\x50\x61\x74\x68'],_0x26f4c3(0x48b,0x499),'\x63\x6f\x6d\x6d\x61\x6e\x64\x73','\x63\x61\x63\x68\x65',_0x26f4c3(0x48a,0x49a)+'\x61');if(semver['\x6c\x74'](global['\x63\x6f\x6e\x66\x69\x67'][_0x26f4c3(0x47d,0x481)],_0x26f4c3(0x488,0x492)))return console['\x6c\x6f\x67'](_0x26f4c3(0x48a,0x497)+_0x26f4c3(0x484,0x489)+_0x26f4c3(0x489,0x47f)+'\x45\x20\x43\x4f\x44\x45\x20\x43\u0168\x20'+_0x26f4c3(0x49c,0x493));if(!existsSync(dirmain))mkdirSync(dirmain);if(typeof global[_0x26f4c3(0x499,0x48f)+'\x6c\x65'][this['\x63\x6f\x6e\x66\x69\x67'][_0x26f4c3(0x4ac,0x49f)]]==_0x26f4c3(0x498,0x488))global['\x63\x6f\x6e\x66\x69\x67\x4d\x6f\x64\x75'+'\x6c\x65'][this[_0x26f4c3(0x47a,0x48b)][_0x26f4c3(0x4af,0x49f)]]={};function _0x26f4c3(_0x247b32,_0x4f5ae4){return _0x4338(_0x4f5ae4-0x31f,_0x247b32);}if(typeof global[_0x26f4c3(0x493,0x48f)+'\x6c\x65'][this[_0x26f4c3(0x49a,0x48b)]['\x6e\x61\x6d\x65']]['\x66\x69\x73\x68\x44\x61\x74\x61']==_0x26f4c3(0x47f,0x488))global['\x63\x6f\x6e\x66\x69\x67\x4d\x6f\x64\x75'+'\x6c\x65'][this[_0x26f4c3(0x48b,0x48b)][_0x26f4c3(0x48f,0x49f)]][_0x26f4c3(0x47d,0x484)]=[];if(typeof global[_0x26f4c3(0x495,0x48f)+'\x6c\x65'][this['\x63\x6f\x6e\x66\x69\x67'][_0x26f4c3(0x496,0x49f)]][_0x26f4c3(0x488,0x485)]==_0x26f4c3(0x485,0x488))global['\x63\x6f\x6e\x66\x69\x67\x4d\x6f\x64\x75'+'\x6c\x65'][this[_0x26f4c3(0x48b,0x48b)]['\x6e\x61\x6d\x65']][_0x26f4c3(0x480,0x485)]=[];global[_0x26f4c3(0x48d,0x48f)+'\x6c\x65'][this[_0x26f4c3(0x48f,0x48b)][_0x26f4c3(0x490,0x49f)]][_0x26f4c3(0x48f,0x487)]=dirmain||null;if(global[_0x26f4c3(0x480,0x48f)+'\x6c\x65'][this[_0x26f4c3(0x483,0x48b)][_0x26f4c3(0x4a8,0x49f)]][_0x26f4c3(0x481,0x484)]['\x6c\x65\x6e\x67\x74\x68']==-0x1*-0x24+-0x16b*-0x2+-0x2fa){const fishData=JSON['\x70\x61\x72\x73\x65'](readFileSync(await global[_0x26f4c3(0x48e,0x490)][_0x26f4c3(0x48a,0x483)]['\x64\x61\x74\x61'](_0x26f4c3(0x489,0x48a))));for(const singleData of fishData)await global[_0x26f4c3(0x497,0x48f)+'\x6c\x65'][this['\x63\x6f\x6e\x66\x69\x67'][_0x26f4c3(0x4ac,0x49f)]][_0x26f4c3(0x47c,0x484)]['\x70\x75\x73\x68'](singleData);}if(global[_0x26f4c3(0x484,0x48f)+'\x6c\x65'][this[_0x26f4c3(0x496,0x48b)][_0x26f4c3(0x49f,0x49f)]][_0x26f4c3(0x481,0x485)]['\x6c\x65\x6e\x67\x74\x68']==0xdfd+0x73c+-0x1539){const rodData=JSON[_0x26f4c3(0x491,0x49e)](readFileSync(await global[_0x26f4c3(0x489,0x490)]['\x61\x73\x73\x65\x74\x73'][_0x26f4c3(0x48c,0x496)](_0x26f4c3(0x489,0x482))));for(const singleData of rodData)await global[_0x26f4c3(0x49b,0x48f)+'\x6c\x65'][this['\x63\x6f\x6e\x66\x69\x67'][_0x26f4c3(0x4a0,0x49f)]][_0x26f4c3(0x494,0x485)]['\x70\x75\x73\x68'](singleData);}function _0x4338(_0x275237,_0x44db97){return _0x4338=function(_0x63942f,_0x10f388){_0x63942f=_0x63942f-(-0xc94+-0x543*-0x5+-0xc5b);let _0x2fdcaa=_0x2308[_0x63942f];return _0x2fdcaa;},_0x4338(_0x275237,_0x44db97);}return;
}

module.exports.makeEmptySlot = function () {
    var fishingSlot = [];
    for (i = 0; i <9; i++) fishingSlot.push({
        name: "Empty",
        size: 0.0,
        price: 0
    })
    return fishingSlot;
}

module.exports.getRarity = function () {
    return this.getRarityRecursion(Math.floor(Math.random() * Math.floor(100)), -1, 0)
}

module.exports.getFish = function (fishRarity, currentHour) {
    return global.configModule[this.config.name].fishData.filter(fish => fish.time.includes(currentHour) && fish.rarity.includes(fishRarity));
}

module.exports.addToInventory = (dataUser, critter) => {
    try {
        if (dataUser.inventory[dataUser.inventory.length - 1].price != 0 || typeof dataUser.inventory[dataUser.inventory.length - 1].price == "undefined") throw "[ Fishing ] Your inventory does not have enough storage space";
        else {
            for (i = 0; i < dataUser.inventory.length; i++) {
                if (dataUser.inventory[i].price == 0) {
                    dataUser.inventory[i] = critter;
                    i = dataUser.inventory.length;
                }
            }
        }
        return [null, dataUser.inventory];
    }
    catch (error) { return [error, null] }
}

module.exports.getRarityRecursion = function (chance, index, number) {
    const catchChance = {
        'Very Common': 46,
        'Common': 30,
        'Uncommon': 20,
        'Rare': 5,
        'Very Rare': 1
    }
    const rarityList = [
        'Very Common',
        'Common',
        'Uncommon',
        'Rare',
        'Very Rare'
    ]

    if (index === 0 && chance <= catchChance[rarityList[0]]) return rarityList[0]
    else if (index >= rarityList.length - 1 && chance >= catchChance[rarityList[rarityList.length - 1]]) return rarityList[rarityList.length - 1]
    else if (chance > number && chance <= (number + catchChance[rarityList[index + 1]])) return rarityList[index + 1];
    else return this.getRarityRecursion(chance, index + 1, (number + catchChance[rarityList[index + 1]]));
}

module.exports.handleReply = async function ({ event, api, Currencies, handleReply }) {
    if (String(event.senderID) !== String(handleReply.author)) return;
    const { readFileSync, writeFileSync } = global.nodemodule["fs-extra"];
    const { increaseMoney, decreaseMoney } = Currencies;
    const { body, threadID, messageID, senderID } = event;
    const { type, dirUser } = handleReply;

    switch (type) {
        case "menushop": {
            if (isNaN(body)) return api.sendMessage("[ Fishing Shop ] Your selection must be a number!", threadID, messageID);
            if (body > 4 || body < 1) return api.sendMessage("[ Fishing Shop ] That selection does not exist!", threadID, messageID);
            switch (body) {
                case "1": {
                    var listItems = [], i = 1;
                    for (const item of global.configModule[this.config.name].rodData) listItems.push(`❯ ${i++}/ ${item.name}: ${item.cost}$ - Durability: ${item.durability}, Cooldown: ${item.cooldown} second(s)`);
                    return api.sendMessage(`「 Fishing Buy 」\nReply to this message with the number of your choice\n\n${listItems.join("\n")}`, event.threadID, (error, info) => {
                        client.handleReply.push({
                            name: this.config.name,
                            messageID: info.messageID,
                            author: event.senderID,
                            type: "buymenu",
                            dirUser
                        });
                    }, event.messageID);
                }

                case "2": {
                    return api.sendMessage("「 Fishing Buy 」\nReply to this message with the number of your choice\n\n❯ 1/ Sell all fish.\n❯ 2/ Sell 'Rare' fish.\n❯ 3/ Sell 'Common' fish\n❯ 4/ Sell 'Uncommon' fish\n❯ 5/ Sell 'Very Common' fish\n❯ 6/ Bán cá loại 'Very Rare'", threadID, (error, info) => {
                        client.handleReply.push({
                            name: this.config.name,
                            messageID: info.messageID,
                            author: senderID,
                            type: "sellmenu",
                            dirUser
                        });
                    }, messageID);
                }

                case "3": {
                    return api.sendMessage("「 Fishing Upgrade 」\nReply to this message with the number of your choice\n\n❯ 1/ Upgrade inventory - Upgrade inventory\n❯ 2/ Fix fishing rod - Repair your fishing rod",threadID, (error, info) => {
                        client.handleReply.push({
                            name: this.config.name,
                            messageID: info.messageID,
                            author: event.senderID,
                            type: "upgrademenu",
                            dirUser
                        });
                    }, messageID);
                }
            }
        }

        case "buymenu": {
            try {
                if (isNaN(body)) return api.sendMessage("[ Fishing Buy ] Your selection must be a number!", threadID, messageID);
                const dataItems = global.configModule[this.config.name].rodData
                if (body > dataItems.length || body < 1) return api.sendMessage("[ Fishing Buy ] That selection does not exist!", threadID, messageID);
                var dataUser = JSON.parse(readFileSync(dirUser, "utf-8"));
                let userMoney = (await Currencies.getData(senderID)).money;
                const itemUserChoose = dataItems[parseInt(body) - 1];
                if (userMoney < itemUserChoose.cost) return api.sendMessage(`[ Fishing Buy ] You do not have enough money to buy the selected fishing rod. You are short by approximately ${itemUserChoose.cost - userMoney}$`, threadID, messageID);
                dataUser.fishingrod.rodType = itemUserChoose.rodType;
                dataUser.fishingrod.rodName = itemUserChoose.name;
                dataUser.fishingrod.cooldownTime = itemUserChoose.cooldown;
                dataUser.fishingrod.durability = dataUser.fishingrod.durabilityDefault = itemUserChoose.durability;
                dataUser.fishingrod.moneyFix = Math.floor(Math.random() * (itemUserChoose.moneyFix[1] - itemUserChoose.moneyFix[0] + 1) + itemUserChoose.moneyFix[0]);
                dataUser.fishingrod.rateBroken = itemUserChoose.rateBroken;
                await decreaseMoney(senderID, itemUserChoose.cost);
                writeFileSync(dirUser, JSON.stringify(dataUser, null, 4), "utf-8");
                return api.sendMessage(`[ Fishing Buy ] Successfully purchased "${itemUserChoose.name}" với giá ${itemUserChoose.cost}$`, threadID, messageID);
            } catch (error) { console.log(error); return api.sendMessage("[ Fishing Buy ] An unexpected error occurred during your transaction!", threadID, messageID) }
        }

        case "sellmenu": {
            if (isNaN(body)) return api.sendMessage("[ Fishing Sell ] Your selection must be a number!", threadID, messageID);
            if (body > 6 || body < 1) return api.sendMessage("[ Fishing Sell ] That selection does not exist!", threadID, messageID);
            switch (body) {
                case "1": {
                    try {
                        var dataUser = JSON.parse(readFileSync(dirUser, "utf-8")), index = 0, totalAll = 0;
                        for (item of dataUser.inventory) {
                            totalAll += item.price;
                            dataUser.inventory[index++] = {
                                name: "Empty",
                                size: 0.0,
                                price: 0
                            };
                        }
                        await increaseMoney(senderID, totalAll);
                        writeFileSync(dirUser, JSON.stringify(dataUser, null, 4), "utf-8");
                        return api.sendMessage(`[ Fishing Sell ] You successfully sold all fish in your inventory and earned ${totalAll}$`, threadID, messageID);
                    } catch (error) { console.log(error); return api.sendMessage("[ Fishing Sell ] An unexpected error occurred during your transaction!", threadID, messageID) }
                }

                case "2": {
                    return api.sendMessage("WIP", threadID, messageID);
                } 

                case "3": {
                    return api.sendMessage("WIP", threadID, messageID);
                } 

                case "4": {
                    return api.sendMessage("WIP", threadID, messageID);
                } 

                case "5": {
                    return api.sendMessage("WIP", threadID, messageID);
                } 

                case "6": {
                    return api.sendMessage("WIP", threadID, messageID);
                } 
            }
        }

        case "upgrademenu": {
            if (isNaN(body)) return api.sendMessage("[ Fishing Sell ] Your selection must be a number!", threadID, messageID);
            if (body > 2 || body < 1) return api.sendMessage("[ Fishing Sell ] That selection does not exist!", threadID, messageID);
            switch (body) {
                case "1": {
                    const dataUser = JSON.parse(readFileSync(dirUser, "utf-8"));
                    return api.sendMessage(`[ Fishing Upgrage ] Hiện tại bạn đang có ${dataUser.inventory.length + 1} vị trí có thể chứa đồ\nĐể mua thêm vị trí chứa đồ, bạn hãy reply(phản hồi) tin nhắn này số lượng vị trí bạn muốn mua!`, threadID, (error, info) => {
                        client.handleReply.push({
                            name: this.config.name,
                            messageID: info.messageID,
                            author: senderID,
                            type: "upgradestorage",
                            dirUser
                        });
                    }, messageID);
                }
                
                case "2": {
                    try {
                        var dataUser = JSON.parse(readFileSync(dirUser, "utf-8"));
                        let userMoney = (await Currencies.getData(event.senderID)).money;
                        if (dataUser.fishingrod.durability > dataUser.fishingrod.durabilityDefault / 2) return api.sendMessage("[ Fishing Upgrade ] Your fishing rod does not need repairs yet", threadID, messageID);
                        if (userMoney < dataUser.fishingrod.moneyFix) return api.sendMessage(`[ Fishing Upgrade ] You do not have enough money to repair your fishing rod. You are short by approximately ${moneyOfUpgrade - userMoney}$`, threadID, messageID);
                        dataUser.fishingrod.durability = dataUser.fishingrod.durabilityDefault;
                        await decreaseMoney(senderID, dataUser.fishingrod.moneyFix);
                        writeFileSync(dirUser, JSON.stringify(dataUser, null, 4), "utf-8");
                        return api.sendMessage(`[ Fishing Upgrade ] You successfully repaired your fishing rod for ${dataUser.fishingrod.moneyFix}$`, threadID, messageID);
                    } catch (error) { console.log(error); return api.sendMessage("[ Fishing Upgrade ] An unexpected error occurred during your transaction!", threadID, messageID) }
                }
            }
        }

        case "upgradestorage": {
            try {
                if (isNaN(body)) return api.sendMessage("[ Fishing Upgrade ] Your selection must be a number!", threadID, messageID);
                if (body < 0) return api.sendMessage("[ Fishing Upgrade ] Lựa chọn của bạn không phải là số âm!", threadID, messageID);
                var dataUser = JSON.parse(readFileSync(dirUser, "utf-8"));
                let userMoney = (await Currencies.getData(senderID)).money;
                const moneyOfUpgrade = parseInt(body) * 2000;
                if (userMoney < moneyOfUpgrade) return api.sendMessage(`[ Fishing Upgrade ] You do not have enough money to purchase additional inventory slots. You are short by approximately ${moneyOfUpgrade - userMoney}$`, threadID, messageID);
                for (var i = 0; i < parseInt(body) - 1; i++) dataUser.inventory.push({
                    name: "Empty",
                    size: 0.0,
                    price: 0,
                });
                await decreaseMoney(senderID, moneyOfUpgrade);
                writeFileSync(dirUser, JSON.stringify(dataUser, null, 4), "utf-8");
                return api.sendMessage(`[ Fishing Upgrade ] Successfully purchased ${body} vị trí với giá ${moneyOfUpgrade}$!`, threadID, messageID);
            } catch (error) { console.log(error); return api.sendMessage("[ Fishing Upgrade ] An unexpected error occurred during your transaction!", threadID, messageID) }
        }

        
    }
}

module.exports.run = async function ({ event, api, args }) {
    const { readFileSync, writeFileSync, existsSync } = global.nodemodule["fs-extra"];
    const { join } = global.nodemodule["path"];
    const moment = global.nodemodule["moment-timezone"];
    const { threadID, messageID, senderID } = event;
    const dirUser = join(global.configModule[this.config.name].dirData, `${senderID}.json`);

    switch ((args[0] || "").toLowerCase()) {
        case "register":
        case "-r": {
            try {
                if (existsSync(dirUser)) return api.sendMessage("[ Fishing ] You have already registered to fish in this area!", threadID, messageID);
                var newData = {};
                newData.fishingrod = {
                    "rodType": 0,
                    "enchantRod": {}
                };
                newData.inventory = this.makeEmptySlot();
                newData.totalCatch = newData.totalMoney = newData.point = newData.lastTimeFishing = 0;
                writeFileSync(dirUser, JSON.stringify(newData, null, 4), "utf-8");
                return api.sendMessage("[ Fishing Register ] You have successfully registered for fishing!", threadID, messageID);
            } catch { return api.sendMessage("[ Fishing Register ] An unexpected error occurred!", threadID, messageID) }
        }

        case "shop": {
            if (!existsSync(dirUser)) return api.sendMessage("[ Fishing Shop ] You must register for fishing before using the shop!", threadID, messageID);
            return api.sendMessage("‏‏‎「 Fishing Shop 」\nReply to this message with the number of your choice\n\n❯ 1/ Buy items.\n❯ 2/ Sell caught fish.\n❯ 3/ Upgrade equipment.\n❯ 4/ Enchant equipment.", threadID, (error, info) => {
                global.client.handleReply.push({
                    name: this.config.name,
                    messageID: info.messageID,
                    author: event.senderID,
                    type: "menushop",
                    dirUser
                })
            }, messageID);
        }

        case "inventory":
        case "inv": {
            if (!existsSync(dirUser)) return api.sendMessage("[ Fishing ] You must register for fishing before using the shop!", threadID, messageID);
            return api.sendMessage("「 Fishing Shop 」\nReply to this message with the number of your choice\n\n❯ 1/ View fishing rod stats\n❯ 2/ View inventory", threadID, (error, info) => {
                global.client.handleReply.push({
                    name: this.config.name,
                    messageID: info.messageID,
                    author: event.senderID,
                    type: "inventorymenu",
                    dirUser
                })
            }, messageID);
        }
        
        default: {
            try {
                if (!existsSync(dirUser)) return api.sendMessage("[ Fishing ] You have not registered to fish in this area!", threadID, messageID);
                var dataUser = JSON.parse(readFileSync(dirUser, "utf-8"));
                const dateNow = moment().tz("Asia/Ho_Chi_minh");
                const format = new Intl.NumberFormat();
                if (dataUser.fishingrod.rodType == 0) return api.sendMessage("[ Fishing ] You do not have a fishing rod yet. Buy one and try again!", threadID, messageID);
                if (dataUser.fishingrod.durability <= 0) return api.sendMessage("[ Fishing ] Your fishing rod is broken. Repair it or buy a new one to continue fishing.", threadID, messageID);
                if (Math.floor((dataUser.fishingrod.cooldownTime) - (dateNow.unix() - dataUser.lastTimeFishing)) > 0) return api.sendMessage("[ Fishing ] You are currently on cooldown. Please wait a moment and try again.", threadID, messageID);
                
                const fishRarity = this .getRarity();
                const currentHour = dateNow.hours();
                const fishData = await this.getFish(fishRarity, currentHour);
                if (!fishData) return api.sendMessage("[ Fishing ] There are currently no fish in the pond.", threadID, messageID);

                var caught = fishData[Math.floor(Math.random() * ((fishData.length - 1) - 0 + 1)) + 0];
                caught.size = (typeof caught.size != "array") ? caught.size : (Math.random() * (caught.size[1] - caught.size[0]) + caught.size[0]).toFixed(1);
                dataUser.fishingrod.durability = dataUser.fishingrod.durability - Math.floor(Math.random() * (dataUser.fishingrod.rateBroken[1] - dataUser.fishingrod.rateBroken[0] + 1) + dataUser.fishingrod.rateBroken[0]);
                dataUser.lastTimeFishing = dateNow.unix();
                dataUser.totalCatch += 1;
                dataUser.point += caught.price;
                const [error, inventory] = this.addToInventory(dataUser, caught);
                if (error) return api.sendMessage(error, threadID, messageID);
                dataUser.inventory = inventory;
                writeFileSync(dirUser, JSON.stringify(dataUser, null, 4), "utf-8");

                return api.sendMessage(`=== You caught a ${caught.name}! ===\n\n❯ Size: ${caught.size} cm\n❯ Rarity: ${caught.rarity}\n❯ Money earned: ${format.format(caught.price)}$`, threadID, messageID);
            } catch (error) { console.log(error); return api.sendMessage("[ Fishing ] An unexpected error occurred.\n'I forgot to clean the pond, so all the fish died.' - CatalizCS", threadID, messageID) }
        }
    }
}