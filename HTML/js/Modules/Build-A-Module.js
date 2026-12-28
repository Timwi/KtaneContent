// Page 2 - Operators Table
const operatorsWithAsterisks = [false, true, false, true, true, true, true];
var selectedOperators = [];
var operatorsTable = [];

// Outputs - Symboled Tape
var symboledTapeTable = [];

// Output - Mechanical Tapper
var mechanicalTapper = [];

// Inputs - Lights Out
var lightsOutTable = [];
var possibleLightsOut = [
	[1,0,1,0,1,0,0,1,0,1,1,1,1,0,1,0],
	[1,1,0,0,1,0,1,1,1,0,1,0,0,1,0,1],
	[1,0,1,0,0,1,1,1,0,0,1,1,0,0,1,1],
	[1,1,0,0,1,1,1,0,0,1,1,1,0,0,1,0],
	[1,1,0,0,1,0,1,1,0,0,1,0,1,1,0,1],
	[0,1,0,0,1,1,0,1,0,1,1,0,1,0,1,1],
	[1,0,1,1,1,0,0,0,0,0,1,1,1,1,1,0],
	[1,1,0,1,1,0,1,1,1,0,0,1,0,0,0,1],
	[0,1,0,1,0,0,1,0,0,1,1,0,1,1,1,1],
	[0,1,1,1,0,0,1,0,1,0,0,1,0,1,1,1]
];

// Inputs - Clockwork Tower
var clockworkTower = [];

// Inputs - Wires and Plugs
var possibleWirePlugs = [
	["+1", "+2", "+3", "+5", "-1", "-4"],
	["+0", "+1", "+1", "+3", "+5", "-1"],
	["+2", "+2", "+3", "+4", "-1", "-3"],
	["+1", "+3", "+4", "+5", "-2", "-3"],
	["+1", "+2", "+3", "+4", "-2", "-3"],
];
var selectedWirePlugs = "";

// Quirks - A Massive Amount of Wires
var selectedWiresOperator;
var selectedWiresRepeats;

// Quirk - Parity Timer
var selectedParityTimerValue;



function setRules(rnd){
	// Page 2 - Operators Table
    selectedOperators = rnd.shuffleFisherYates([0, 1, 2, 3, 4, 5, 6]);
	operatorsTable = [];
	
	for (var i = 0; i < 9; i ++){
		operatorsTable[i] = rnd.shuffleFisherYates([0,0,1,1,2,2,3,3]).map((x) => selectedOperators[x]);
	}
	
	// Outputs - Symboled Tape
	symboledTapeTable = rnd.shuffleFisherYates([0,1,2,3,4,5,6,7,8,9,0,1,2,3,4,5,6,7,8,9,0,1,2,3,4,5,6,7,8,9]);
	
	// Inputs - Lights Out
	lightsOutTable = possibleLightsOut[rnd.next(0, possibleLightsOut.length)];
	
	// Inputs - Lights Out
	clockworkTower = rnd.shuffleFisherYates([0,1,2,3,4,5,6,7,8,9]);
	
	// Outputs - Mechanical Tapper
	mechanicalTapper = rnd.shuffleFisherYates([1,2,3,4,5,6,7,8,9,0]);
	
	// Inputs - Wires and Plugs
	var _plugs = possibleWirePlugs[rnd.next(0, possibleWirePlugs.length)];
	selectedWirePlugs = rnd.shuffleFisherYates(_plugs).join(" ");
	
	// Quirks - A Massive Amount of Wires
	selectedWiresOperator = rnd.next(0, 2);
	selectedWiresRepeats = rnd.next(0, 4);
	
	// Quirks - Parity Timer
	selectedParityTimerValue = rnd.next(0,8);
	
	applyRules();
}

function setDefaultRules(rnd){
	// Page 2 - Operators Table
	selectedOperators = [0, 1, 2, 3];
	operatorsTable = [[0,1], [3,1], [0,2], [2,1], [3,0], [1,0], [3,2], [1,3], [2,0]];
	
	// Outputs - Symboled Tape
	symboledTapeTable = rnd.shuffleFisherYates([0,1,2,3,4,5,6,7,8,9,0,1,2,3,4,5,6,7,8,9,0,1,2,3,4,5,6,7,8,9]);
	
	// Outputs - Mechanical Tapper
	mechanicalTapper = [1,2,3,4,5,6,7,8,9,0];
	
	// Inputs - Lights Out
	lightsOutTable = [1,0,1,0,1,0,0,1,0,1,1,1,1,0,1,0];

	// Inputs - Lights Out
	clockworkTower = [0,1,2,3,4,5,6,7,8,9];

	// Inputs - Wires and Plugs
	selectedWirePlugs = "+1 +3 -1 +5 -4 +2";

	// Quirks - A Massive Amount of Wires
	selectedWiresOperator = 0;
	selectedWiresRepeats = 0;

	// Quirks - Parity Timer
	selectedParityTimerValue = 0;

	applyRules();
}

function applyRules(){
	// Page 2 - Operators Table
	const operatorsTableCells = document.querySelectorAll(".operators-table td");
	for (var i = 0; i < 9; i ++) {
		const tableContent = operatorsTable[i];
		operatorsTableCells[i].innerText = `${BuildAModule.OperatorsInitials[tableContent[0]]} ${BuildAModule.OperatorsInitials[tableContent[1]]}`;
	}
	
	const operatorsTableDescriptionCell = document.querySelector(".operators-table #description");
	const operatorsFootnotes = document.querySelector(".footnote");
	var outputDescriptions = "";
	var totalAsterisks = "";
	var outputFootnotes = "";
	for (var i = 0; i < 4; i ++){
		
		outputDescriptions += `${BuildAModule.OperatorsInitials[selectedOperators[i]]} = ${BuildAModule.OperatorsDescriptions[selectedOperators[i]]}`;
		if (operatorsWithAsterisks[selectedOperators[i]]) {
			totalAsterisks += "*";
			outputDescriptions += totalAsterisks;
			
			if (totalAsterisks != "*") { outputFootnotes += "<br>"; }
			outputFootnotes += totalAsterisks;
			outputFootnotes += BuildAModule.OperatorsFootnotes[selectedOperators[i]];
		}
		
		if (i < 3) { outputDescriptions += "<br>"; }
	}
	operatorsFootnotes.innerHTML = outputFootnotes;
	operatorsTableDescriptionCell.innerHTML = outputDescriptions;
	
	
	// Outputs - Symboled Tape
	const symboledTapeCells = document.querySelectorAll(".tape-table td");
	for (var i = 0; i < 30; i ++) {
		symboledTapeCells[i].innerText = symboledTapeTable[i];
	}
	
	
	// Inputs - Lights Out
	const lightsOutTableCells = document.querySelectorAll(".lights-out td");
	for (var i = 0; i < 16; i ++){
		lightsOutTableCells[i].removeAttribute("class");
		lightsOutTableCells[i].setAttribute("class", lightsOutTable[i] == 1 ? "fill" : "corner");
	}
	
	
	// Inputs - Clockwork Tower
	const clockworkTowerNumbers = document.querySelectorAll(".clock-digit tspan");
	for (var i = 0; i < 10; i ++){
		clockworkTowerNumbers[i].textContent = clockworkTower[i];
	}
	
	// Outputs - Mechanical Tower
	const tapCodeTable = document.querySelectorAll(".tap-code td");
	const tapCodeSingular = document.querySelector(".tap-code-ruleseed");
	
	for (var i = 0; i < 9; i ++){
		tapCodeTable[i].innerText = mechanicalTapper[i];
	}
	tapCodeSingular.innerText = mechanicalTapper[9];
	
	
	// Inputs - Wires and Plugs
	const plugsData = document.querySelector(".plugs");
	plugsData.textContent = selectedWirePlugs;

	// Quirks - A Massive Amount of Wires
	const wiresRepeat = document.querySelector(".wires-repeat");
	const wiresOperator = document.querySelector(".wires-operator");
	
	wiresRepeat.textContent = BuildAModule.MassiveWiresValues[selectedWiresRepeats];
	wiresOperator.textContent = BuildAModule.Ordinals[selectedWiresOperator];

	// Quirks - Parity Timer
	const parityTimerText = document.querySelector(".parity-timer-data");
	parityTimerText.textContent = BuildAModule.ParityTimerValues[selectedParityTimerValue];
}