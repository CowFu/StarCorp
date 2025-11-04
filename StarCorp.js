//Space Corp - An incremental space game made in javascript
//GPL v2.0 license https://www.gnu.org/licenses/gpl-2.0.txt
//Author: Stephen Hanson 2015-05-21

//0: money 1: science 2-n: Materials 
var resources = [0,0,0,0,0,0];
var log = ["","","","","","","","","",""];
var tick = 0;
//determines the current navmenu so only existing html elements will be updated
//0:ship 1:crew 2:mission 3:science 4:shop 5:help 10:nothing default
var currentMenu = 10; 
//controls the current gamestate, 0:travel 1:combat 2:exploration 3:science 4:results
var gameState = 4;
//general purpose toggle that swaps every tick
var toggle = true;

var flavor = {
	crewNames:["Harry Canyon","Anita Glascock","Buck Naked","Ben Dover","Tessa Tickle","Justine Beaver","Rufus Leaking","Kelly Lingus","Anita Softwood","Amanda B. Reckonwith","Peter Guzzinia","Eileen Dover","Pete Moss","Melanie Letters","Fanny Shining","Hilda Climb","Ruth Less","Phil Chambers","Ophelia Marbles","Johnson Long","Dick Mountenjoy","Mel Function","Godiva Headache","Denise Shaking","Jack Offerman","Ethel L. Cahall","Phil Lattio","Connie Lingus","Neal Down","Ben D. Fender","Lance Boyle","Bruce Easley","Juan Morefore DeRhode","Olga Fokyrcelf","Ava Jyna","Harry P. Ness","Janet Uppissass","Dick Smith","Marcus Absent","Annabelle Rang","Marco DeStinkshun","Anita Hanjob","Mason Jarr","Bill Overdew","Elmer Sklue","Kay Mart","Polly Dent","Claire Voyance","Lafayette S. Cadrille","Hugh G. Rection","Arch N. Emmy","Pat Fanny","Sally Mander","Rhoda Mule","Rhea Pollster","Heather N. Yonn","Helen Highwater","Frieda Slaves","Al B. Tross","Teddy Bear","Etta Booger","Robin Droppings","Pepe C. Cola","Agatha L. Outtathere","Forrest Ranger","Bertha D. Blues","Carmen Ghia","Rex Karrs","Anne Teake","Stella Constellation","Phil N. Underwear","Olin DeMotor","Lulu Anna Bitcrazy","Art Exhibit","Eli Ondefloor","Homer Sexual","Ricky T. Ladder","Rod N. Tootheecore","Hammond Eggs","Shirley U. Jest","Anna Septic","Cass Trate","George Washington Sleptier","Hope Ferterbest","Tanya Hyde","Pat Pending","Frank Furter","Frank N. Beans","Dinah Might","Mandy Lifeboats","Allen Rench","Sharon Sharalike","Lotta Zits","Rob A. Bank","Morgan U. Canhandle","Hedda A. Borshun","Joy Anna DeLight","Pat McGroin","Jimmy DeLocke","Laura Norder","Kurt Remarque","May K. Fist","Darryl Likt","Taylor Maid","Perry Mecium","Roger Overandout","Frank N. Sense","Will U. Shuddup","Buddy System","Milton Yermouth"],
	playerShips:[//0: escape pod
				 "\n\n\n\n \\____\n~=|__o)\n /",
				 //1: fighter
				 "\n\n __\n | \\_\n=[_|_)--._____\n=[,--,-------' \n[|_/\"'  ",
				 //2: Big Rocket
				 "\n[=====>\n[  (    _____\n \\__\\,-'//   `--._\n  [_/ ||,-----._  \\\\___\n  [_) |||  ()()   ~[___>\n  [_\\_||`-----'   //\n /  /'-.\\\\___,--'===(-\n[  (\n[=====>",
				 //3: Enterprise
				 "\n\n _..._________________          ,\n(\ [ ===----====--|__|) ___..--\"_`--.._____\n `&#175;&#175;&#175;&#175;&#175;&#175;&#175;&#175;&#175;&#175;&#175;&#175;&#175;&#175;| |\"\"` [_\"\"_-___________\"_/\n                | |   /..../`'-._.-'`\n            ____| |__/::..'_\n            |\ \".`\"` '_____\/\/\\\n            `\"'-.   \"\"\"\"\"  \\/\n                 &#175;&#175;&#175;&#175;&#175;&#175;&#175;&#175;&#175;&#175;&#175;",
				 //4: BattleCruiser
				 "              /---------\\\n             |.---------,|\n|-^~--,      |'---------'|      _-'----',--#\n=~~--. |---/=|___________|=\\-~-|~~~~~~~~~|\n=____||| |[| |@@@+-+|@-@@| |-|#|==- ._--,|]-\n=~~~~||| |[| |@@@+-+|@-@@| |-|#|    '~=='|]-\n=__--' |---\\=|~~~~~~~~~~~|=/-~-|_________|\n|__,--'      |,---------,|    -=\\       /\n              \\_________/        \\_____/==:=--"],
	enemyShips:[//0: Space
				"*         \n*                                            * \n\n*                         \n\n\n*   \n*                                  \n\n*                                                *     ",
				//1: explosion small
				"\n\n.-.       \n.(      )/   \n( ,  .  .  \\  \n( ;  (.   \   ) \n/:  _ .      . \n(  .   )  )\\  \n.._  . -   ",
				//2: Enemy small fighter
				"\n\n\n__  \n/_|  \n.'----().__]=\n',----,-.__]=\n\\_|  ",
				//3: Flying Saucer
				"\n\n|         \n.-\"^\"-.      \n/_....._\     \n.-\"`         `\"-. \n(  ooo  ooo  ooo  )\n'-.,_________,.-' ",
				//4: Earth
				"*  \n*                                          \n    .-''-'-.      \n  ,':::<_,-.`.    \n*             /):::,--,_>\\_\\   \n|::::(      \\_:|  \n|:::::`-.    /:|  \n \\`-.:::;  /::/   \n*                                `.(::::\\/:,'    \n    `-....-'      ",
				"Ship 4"],
	ranks:["Ensign", "LT", "CDR", "LCDR", "LTJG"]
};

var mission = {
	distance: 0,
	enemyShields: 0,
	explorationDistance: 0,
	scienceRemaining: 0,
	missionLevel: 1,
	missionType: 1,
	missionTimer: 4
};

var crew = {
	engineer: [0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,"Engineer"],
	science: [0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,"Science"],
	pilot: [0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,"Pilot"],
	security: [0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,"Security officer"],
	navigator: [0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,"Navigator"],
	operations: [0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,"Operations officer"],
	tactical: [0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,"Tactical officer"],
	doctor: [0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,"Doctor"],
	intelligence: [0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,"Intelligence agent"],
	astrometrics: [0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,"Astrometrics officer"],
}

/*  0:Bridge 1: Engine Room
	1:Engine Room
*/
var rooms = [[1,1,1,1,2,2,2,2,1,1,2,0,0,0,0,0,0,0,0,0,20,0,0,0,0,0,0,"Bridge"],
			 [0,0,0,0,0,1,2,0,1,1,0,1,0,0,0,0,0,0,0,0,10,1,0,5,10,0,0,'Engine Room']]
	/*
		0: weapons
		1: shields
		2: engines
		3: sensors
		4: maxWeapons
		5: maxShields
		6: maxEngines
		7: maxsensors
		8: boostBonus
		9: currentRooms
		10: maxCrew
		11: weaponStrength
		12: weaponDelay
		13: hitrating
		14: weaponCritHit
		15: weaponCritDam
		16: targetWeapons  
		17: targetShields
		18: targetEngines
		19: targetSensors
		20: maxShields
		21: shieldRegen
		22: shieldReduction
		23: dodgeRating
		24: topSpeed
		25: moneyMultiplier
		26: scienceMultiplier		
	*/

var ships = {
	rooms: [2,3,5,8,13,21,34,55,89,144,233,377,610,987,1597],
	names: ["Escape pod"]
}

var playerShip = {
	//main stats
	weapons: 1,
	shields: 1,
	engines: 1,
	sensors: 1,
	maxWeapons: 3,
	maxShields: 3,
	maxEngines: 3,
	maxSensors: 3,
	//stat modifiers
	systemBoost: [1,0,0,0],
	currentBoost: 0,
	boostBonus: 1,
	//ship rooms
	maxRooms: 2,
	currentRooms: 1,
	roomList: [[0,"Bridge"]],
	roomBonuses: [0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],
	//crew
	currentCrew: [0,0,0,0,0,0,0,0,0,0],
	crewBonuses: [0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],
	maxCrew: 2,
	crewList: [],
	//offensive stats
	weaponStrength: 0,
	weaponDelay: 5,
	hitRating: 0,
	weaponCritHit: 0,
	weaponCritDam: 0,
	targetWeapons: 0,
	targetEngines: 0,
	targetShields: 0,
	targetSensors: 0,
	//defensive stats
	currentShields: 20,
	maxCurrentShields: 20,
	shieldRegen: 0,
	shieldReduction: 0,
	dodgeRating: 0,
	//meta stats  
	currentShip: 0,
	topSpeed: 0,
	moneyMultiplier: 1,
	scienceMultiplier: 1,
	weaponTimer: 0,
	sensorStrength: 0 //needs to go away
};

var enemyShip = {
	weaponStrength: 0,
	currentShields: 0,
	maxShields: 0,
	weaponDelay: 0,
	weaponTimer: 0
}

function testClick(number){ //test function please ignore
	money += number;
	document.getElementById("money").innerHTML = money;
};

function writeLog() { //Outputs the current text log to the screen
	try {
		var fullLog = "";
		for (let i = 0;i <= 9;i++) {
			if(i == 0){
				fullLog += "<strong><b>";
			}
			if(i == 1) {
				fullLog += "</strong></b>";
			}
			fullLog += log[i];
			if (log[i] != "") {fullLog += "<p>";}
		}
		document.getElementById("log").innerHTML = fullLog;
	} catch(error) {
		console.error("Error in writeLog:", error);
	}
}

function toLog(newLog) { //adds a new log entry and moves all older log entries down
	try {
		for(let i = 9;i >= 1;i--){
			log[i] = log [i-1];
		}
		log[0] = newLog;
		writeLog();
	} catch(error) {
		console.error("Error in toLog:", error);
	}
}

function combatLog(newLog, number) { //writes the log to either the player (0) or enemey (1) combat log
	try {
		if(number == 0) {
			document.getElementById("playerLog").innerHTML = newLog;
			document.getElementById("playerLog").className = "combatBar visible";
		}
		if(number == 1) {
			document.getElementById("enemyLog").innerHTML = newLog;
			document.getElementById("enemyLog").className = "combatBar visible";
		}
	} catch(error) {
		console.error("Error in combatLog:", error);
		toLog("ERROR: combatLog - " + error.message);
	}
}

function saveClick() { //menubar save button
	toLog("Saved!");
}

function loadClick() { //Menubar load button
	toLog("Loaded");
}

function resetClick() { //Menubar reset button
	for(let i= 0;i<resources.length;i++){
		resources[i] = 0;
	}
	//farms = 0; // TODO: undefined variable
	//farmcost = 10; // TODO: undefined variable
	log = ["","","","","","","","","",""];
	//currentLog = 0; // TODO: undefined variable
	gameState = 4;
	toLog("Reset");
}

function returnBar(current, max) { //returns an ascii visualization between two numbers [||||----]
	var output = "[";
	for(let i = 0;i < max;i++) {
		if(i < current) {
			output += "||";
		} else {
			output += "-";
		}
	}
	output+="]";
	return output;
}

function shipClick() { //Navbar ship button
	navSelect(0);
	var htmlOutput = "<span class=\"shipSystem\" onClick=\"systemSelect(0)\" id=\"selectWeapons\">Weapons</span>&nbsp<span id=\"barWeapons\"></span><br><br> \
					  <span class=\"shipSystem\" onClick=\"systemSelect(1)\" id=\"selectShields\">Shields</span>&nbsp<span id=\"barShields\"></span><br><br> \
					  <span class=\"shipSystem\" onClick=\"systemSelect(2)\" id=\"selectEngines\">Engines</span>&nbsp<span id=\"barEngines\"></span><br><br> \
					  <span class=\"shipSystem\" onClick=\"systemSelect(3)\" id=\"selectSensors\">Sensors</span>&nbsp<span id=\"barSensors\"></span><p> \
					  Weapon Power:<span id=\"statsWeaponPower\"></span><br> \
					  Weapon Delay:<span id=\"statsWeaponDelay\"></span><br> \
					  Current Shields:<span id=\"statsCurrentShield\"></span><br> \
					  Max Shields:<span id=\"statsMaxShield\"></span><br> \
					  Top Speed:<span id=\"statsSpeed\"></span><br> \
					  Sensor Strength:<span id=\"statsSensors\"></span><br> \
					  " ;
	
	document.getElementById("mainPanel").innerHTML = htmlOutput;
	systemSelect(playerShip.currentBoost, 1);
	document.getElementById("barWeapons").innerHTML = returnBar(playerShip.weapons, playerShip.maxWeapons);
	document.getElementById("barShields").innerHTML = returnBar(playerShip.shields, playerShip.maxShields);
	document.getElementById("barEngines").innerHTML = returnBar(playerShip.engines, playerShip.maxEngines);
	document.getElementById("barSensors").innerHTML = returnBar(playerShip.sensors, playerShip.maxSensors);
}

function crewClick() { //Navbar crew button
	navSelect(1);
	var htmlOutput = "<h3>Crew menu!</h3>";
	
	document.getElementById("mainPanel").innerHTML = htmlOutput;
}

function missionClick() { //Navbar mission button
	navSelect(2);
	var htmlOutput = "<h3>Mission menu!</h3>";
	
	document.getElementById("mainPanel").innerHTML = htmlOutput;
}

function scienceClick() { //Navbar science button
	navSelect(3);
	var htmlOutput = "Science Menu";
	document.getElementById("mainPanel").innerHTML = htmlOutput;
}

function cargoClick() { //Navbar shop button
	navSelect(4);
	var htmlOutput = "<h3>Shop menu!</h3>";
	
	document.getElementById("mainPanel").innerHTML = htmlOutput;
}

function helpClick() { //Navbar help button
	navSelect(5);
	var htmlOutput = "<h3>Welcome to Star Corp!</h3><p>Here I'll explain the basic controls of Star Corp and how to play the game, what science is, everything<p>maybe some pictures, it'll be great";
	
	document.getElementById("mainPanel").innerHTML = htmlOutput;
}

function navSelect(number) { //changes background color of selected navigation panel button
	try {
		currentMenu = number;

		document.getElementById("shipButton").style.backgroundColor = "";
		document.getElementById("crewButton").style.backgroundColor = "";
		document.getElementById("missionButton").style.backgroundColor = "";
		document.getElementById("scienceButton").style.backgroundColor = "";
		document.getElementById("cargoButton").style.backgroundColor = "";
		document.getElementById("helpButton").style.backgroundColor = "";


		switch (number) {
			case 0:
				document.getElementById("shipButton").style.backgroundColor = "#C0FFFF";
				break;
			case 1:
				document.getElementById("crewButton").style.backgroundColor = "#FFC0FF";
				break;
			case 2:
				document.getElementById("missionButton").style.backgroundColor = "#FFFFC0";
				break;
			case 3:
				document.getElementById("scienceButton").style.backgroundColor = "#C0FFC0";
				break;
			case 4:
				document.getElementById("cargoButton").style.backgroundColor = "#C0C0FF";
				break;
			case 5:
				document.getElementById("helpButton").style.backgroundColor = "#C0C0C0";
				break;
			default:
				toLog("navSelect broke or DevMenu");
		}
	} catch(error) {
		console.error("Error in navSelect:", error);
		toLog("ERROR: navSelect - " + error.message);
	}
}

function addResource(resource, number){ //adds an amount of a resource 
	resources[resource] += number;
}

function devClick() { //dev menu for testing
	currentMenu = 6;
	var htmlOutput = "<h3>Dev Menu!</h3>";
	htmlOutput += 	"<p>Draw Ships</p> \
					 <span class=\"menuButton\" onClick=\"drawEnemy(0)\">EnemyShip0</span> \
					 <span class=\"menuButton\" onClick=\"drawEnemy(1)\">1</span> \
					 <span class=\"menuButton\" onClick=\"drawEnemy(2)\">2</span> \
					 <span class=\"menuButton\" onClick=\"drawEnemy(3)\">3</span> \
					 <span class=\"menuButton\" onClick=\"drawEnemy(4)\">4</span> \
					 <span class=\"menuButton\" onClick=\"drawEnemy(500)\">Undefined</span><br><br> \
					 <span class=\"menuButton\" onClick=\"drawPlayer(0)\">PlayerShip0</span> \
					 <span class=\"menuButton\" onClick=\"drawPlayer(1)\">1</span> \
					 <span class=\"menuButton\" onClick=\"drawPlayer(2)\">2</span> \
					 <span class=\"menuButton\" onClick=\"drawPlayer(3)\">3</span> \
					 <span class=\"menuButton\" onClick=\"drawPlayer(4)\">4</span> \
					 <span class=\"menuButton\" onClick=\"drawPlayer(500)\">undefined</span> \
					 <p>Add Money</p> \
					 <span class=\"menuButton\" onClick=\"addResource(0, 1000)\">$1000</span> \
					 <span class=\"menuButton\" onClick=\"addResource(1, 100)\">&#937;100</span> \
					 <p>Add Crew</p> \
					 <span class=\"menuButton\" onClick=\"addCrew(0)\">Pilot</span> \
					 <span class=\"menuButton\" onClick=\"addCrew(1)\">Science</span> \
					 <span class=\"menuButton\" onClick=\"addCrew(2)\">Security</span> \
					 <span class=\"menuButton\" onClick=\"addCrew(3)\">Navigator</span> \
					 <span class=\"menuButton\" onClick=\"addCrew(4)\">Engineer</span><p> \
					 <span class=\"menuButton\" onClick=\"combatLog('You deal 10 damage',0)\">Player 10 Damage</span> \
					 <span class=\"menuButton\" onClick=\"combatLog('Enemy deals 5 damage',1)\">Enemy 5 Damage</span>";
					 
	document.getElementById("mainPanel").innerHTML = htmlOutput;
}

function addCrew(number) { //adds a crewmember, currently sends random crew toLog
	try {
		var returnString = "";

		switch(number) {
			case 0:
				returnString += "Pilot "
				break;
			case 1:
				returnString += "Science "
				break;
			case 2:
				returnString += "Security "
				break;
			case 3:
				returnString += "Navigator "
				break;
			case 4:
				returnString += "Engineer "
				break;
			default:
				returnString += "NOT FOUND";
		}

		returnString += flavor.ranks[Math.floor(Math.random()*flavor.ranks.length)] + " ";
		returnString += flavor.crewNames[Math.floor(Math.random()*flavor.crewNames.length)];
		toLog(returnString);
	} catch(error) {
		console.error("Error in addCrew:", error);
		toLog("ERROR: addCrew - " + error.message);
	}
}

function systemSelect(choice, quiet) { //determines which system is boosted, second variable should be 1 if you don't want it sent to log
	try {
		var logger = "";

		//sets the systems to the CSS
		if(currentMenu == 0) {
			document.getElementById("selectWeapons").className = "shipSystem";
			document.getElementById("selectShields").className = "shipSystem";
			document.getElementById("selectEngines").className = "shipSystem";
			document.getElementById("selectSensors").className = "shipSystem";
		};

		if(choice == 0) {
			document.getElementById("selectWeapons").className = "selectedSystem";
			playerShip.systemBoost = [playerShip.boostBonus,0,0,0];
			playerShip.currentBoost = 0;
			logger = "More power to the Weapons!";
		} else if (choice == 1) {
			document.getElementById("selectShields").className = "selectedSystem";
			playerShip.systemBoost = [0,playerShip.boostBonus,0,0];
			playerShip.currentBoost = 1;
			logger = "Divert power to the Shields! Hurry!";
		} else if (choice == 2) {
			document.getElementById("selectEngines").className = "selectedSystem";
			playerShip.systemBoost = [0,0,playerShip.boostBonus,0];
			playerShip.currentBoost = 2;
			logger = "All power to the Engines";
		} else {
			document.getElementById("selectSensors").className = "selectedSystem";
			playerShip.systemBoost = [0,0,0,playerShip.boostBonus];
			playerShip.currentBoost = 3;
			logger = "Sensors boosted";
		};
		if (quiet != 1) {
			toLog(logger);
		}
	} catch(error) {
		console.error("Error in systemSelect:", error);
		toLog("ERROR: systemSelect - " + error.message);
	}
}

function statUpdate() { //recalculates the live stats of the ship
	try {
		playerShip.weapons = 0 + playerShip.systemBoost[0]; //TODO CREW BONUS
		playerShip.shields = 0 + playerShip.systemBoost[1];
		playerShip.engines = 0 + playerShip.systemBoost[2];
		playerShip.sensors = 0 + playerShip.systemBoost[3];

		document.getElementById("money").innerHTML = resources[0];
		document.getElementById("science").innerHTML = resources[1];
		document.getElementById("playerShields").innerHTML = "Shields: (" + playerShip.currentShields + "/" + playerShip.maxCurrentShields + ")";

		if(playerShip.currentShields < playerShip.maxCurrentShields) {
			playerShip.currentShields += playerShip.shields+ 1;
			if(playerShip.currentShields > playerShip.maxCurrentShields) {
				playerShip.currentShields = playerShip.maxCurrentShields;
			}
		}
		if(playerShip.currentShields > playerShip.maxCurrentShields) {
			playerShip.currentShields -= 2;
		}

		playerShip.weaponStrength = Math.pow(playerShip.weapons + 1, 3);
		playerShip.weaponDelay = Math.round(Math.pow(.9,playerShip.weapons + 1)*5);
		playerShip.maxCurrentShields = Math.pow((playerShip.shields + 1) * 10, 2);
		playerShip.topSpeed = Math.round(Math.pow((playerShip.engines + 1) * 3,3));
		playerShip.sensorStrength = Math.pow((playerShip.sensors + 1), 3);

		document.getElementById("playerLog").className = "combatBar hidden shiftup";
		document.getElementById("enemyLog").className = "combatBar hidden shiftup";

		if(currentMenu == 0) {
			document.getElementById("barWeapons").innerHTML = returnBar(playerShip.weapons, playerShip.maxWeapons);
			document.getElementById("barShields").innerHTML = returnBar(playerShip.shields, playerShip.maxShields);
			document.getElementById("barEngines").innerHTML = returnBar(playerShip.engines, playerShip.maxEngines);
			document.getElementById("barSensors").innerHTML = returnBar(playerShip.sensors, playerShip.maxSensors);
			document.getElementById("statsWeaponPower").innerHTML = playerShip.weaponStrength;
			document.getElementById("statsWeaponDelay").innerHTML = playerShip.weaponDelay;
			document.getElementById("statsCurrentShield").innerHTML = playerShip.currentShields;
			document.getElementById("statsMaxShield").innerHTML = playerShip.maxCurrentShields;
			document.getElementById("statsSpeed").innerHTML = playerShip.topSpeed;
			document.getElementById("statsSensors").innerHTML = playerShip.sensorStrength;

		}
	} catch(error) {
		console.error("Error in statUpdate:", error);
		toLog("ERROR: statUpdate - " + error.message);
	}
}

function drawEnemy(number) { //draws the enemyShips[number] ASCII @ enemyShip ID
	try {
		var output = "<pre id=\"shipPic\">";
		if(flavor.enemyShips[number] != undefined){
			output += flavor.enemyShips[number];
		} else {
			output += flavor.enemyShips[0];
		}
			output += "</pre>";
		document.getElementById("enemyShip").innerHTML = output;
	} catch(error) {
		console.error("Error in drawEnemy:", error);
		toLog("ERROR: drawEnemy - " + error.message);
	}
}

function drawPlayer(number) { //draws the playerShips[number] ASCII @ playerShip ID
	try {
		var output = "<pre id=\"shipPic\">";
		if(flavor.playerShips[number] != undefined){
			output += flavor.playerShips[number];
		} else {
			output += flavor.playerShips[0];
		}
			output += "</pre>";
		document.getElementById("playerShip").innerHTML = output;
	} catch(error) {
		console.error("Error in drawPlayer:", error);
		toLog("ERROR: drawPlayer - " + error.message);
	}
}

function loadEnemy(){
	try {
		drawEnemy(mission.missionLevel + 1);
		enemyShip.weaponStrength = mission.missionLevel * 3;
		enemyShip.currentShields = mission.missionLevel * 20;
		enemyShip.maxShields = enemyShip.currentShields;
		enemyShip.weaponDelay = 10 - mission.missionLevel;

		enemyShip.weaponTimer = enemyShip.weaponDelay;
		playerShip.weaponTimer = playerShip.weaponDelay;
	} catch(error) {
		console.error("Error in loadEnemy:", error);
		toLog("ERROR: loadEnemy - " + error.message);
	}
}

function missionReward(){
	
	resources[0]+= mission.missionLevel * 10;
	toLog("Recieved $" + mission.missionLevel * 10 + " reward for completing your mission");
}

function missionControl() { //determines current action taken for the current mission
	try {
		if (gameState == 0 ) { //Travel
			drawEnemy(0);
			mission.distance = mission.distance - playerShip.topSpeed;

			if(mission.distance < 0) {
				mission.distance = 0;
			}
			if(mission.distance == 0) {
				gameState = mission.missionType;
				if(mission.missionType == 1) {
					loadEnemy();
				}
			}
			document.getElementById("missionDistance").innerHTML = mission.distance;
		} else if (gameState == 1 ) { //combat
			document.getElementById("enemyShields").innerHTML = "Shields: (" + enemyShip.currentShields + "/" + enemyShip.maxShields + ")";
			document.getElementById("playerShields").innerHTML = "Shields: (" + playerShip.currentShields + "/" + playerShip.maxCurrentShields + ")";
			enemyShip.weaponTimer -= 1;
			playerShip.weaponTimer -= 1;

			if (playerShip.weaponTimer <= 0) {
				enemyShip.currentShields -= playerShip.weaponStrength;
				combatLog("You deal " + playerShip.weaponStrength + " damage",0);
				playerShip.weaponTimer = playerShip.weaponDelay;
			}

			if (enemyShip.currentShields <= 0) {
				enemyShip.currentShields = 0;
				document.getElementById("enemyShields").innerHTML = "Shields: (" + 0 + "/" + enemyShip.maxShields + ")";
				drawEnemy(1);
				toLog("Enemy Defeated");
				missionReward();
				gameState = 4;
			} else if (enemyShip.weaponTimer <= 0) {
				playerShip.currentShields -= enemyShip.weaponStrength;
				combatLog("Enemy hits you for " + enemyShip.weaponStrength + " damage", 1);
				enemyShip.weaponTimer = enemyShip.weaponDelay;
			}


		} else if (gameState == 2 ) { //exploration

		} else if (gameState == 3 ) { //science

		}

		if (gameState == 4 ) { //results decides next mission and resets travel timer
			mission.missionTimer--;

			if(mission.missionTimer <= 0) {
				toLog("Traveling to next mission");
				mission.distance = 100 + Math.floor((Math.round(((Math.random() * 4) + 3)*10)/10) * (Math.pow(mission.missionLevel * 5, 2)));
				gameState = 0;
				mission.missionTimer = 4;
			}
		}
	} catch(error) {
		console.error("Error in missionControl:", error);
		toLog("ERROR: missionControl - " + error.message);
	}
}

function addRoom(number, addflag) { //number = room index: addflag 0=delete room 1= addroom
	try {
		toLog("Constructed a " + rooms[number][27]);
		if(addflag == 1){
			for(let i=0;i<27;i++){
				playerShip.roomBonuses[i] += rooms[number][i];
			}
		} else if (addflag == 0){
			for(let i=0;i<27;i++){
				playerShip.roomBonuses[i] -= rooms[number][i];
			}
		}
	} catch(error) {
		console.error("Error in addRoom:", error);
		toLog("ERROR: addRoom - " + error.message);
	}
}

function loadup(){ //called by window.onload to run programs on startup of the browser
	devClick();
	drawEnemy(0);
	drawPlayer(0);
	addRoom(0, 1);
}

window.onload = loadup;

window.setInterval(function(){ //Game Loop - Tick set on .5 seconds
	statUpdate();
	missionControl();
	tick++;
}, 500);
