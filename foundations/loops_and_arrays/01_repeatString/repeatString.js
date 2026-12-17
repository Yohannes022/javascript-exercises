const repeatString = function(word, amount) {
	// return word.repeat(amount)
	// OR
	if (amount < 0)return "Error"
	let string = ""
	for(let i = 0; i < amount; i++){
		string +=word
	}
	return string
};

// Do not edit below this line
module.exports = repeatString;
