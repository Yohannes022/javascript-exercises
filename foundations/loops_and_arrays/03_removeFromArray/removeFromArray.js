const removeFromArray = function (array, ...num) {
	// create new array
	let newArray = [];

	array.forEach((element) => {
		// push each elements to the new array
		// if only it is not the number that is excluded
		if(!num.includes(element)){
			newArray.push(element)
		}
	});
	return newArray

	// return array.filter(item => item !== num)
};

// Do not edit below this line
module.exports = removeFromArray;
