const gridContainer = document.getElementById("grid-container");
let arr = Array.from({ length: 9 }, () => Array(9).fill(''));
//   9x9 grid with IDs
for (let row = 0; row < 9; row++) {
	for (let col = 0; col < 9; col++) {
		const input = document.createElement("input");
		input.type = "text";
		input.id = `cell-${row}-${col}`;
		input.maxLength = 1;
		input.inputMode = "numeric";
		input.autocomplete = "off";
		input.classList.add("cell");

		// Add spacing for 3x3 box separation
		//if (col % 3 === 2 && col !== 8) input.classList.add("right-border");
		//if (row % 3 === 2 && row !== 8) input.classList.add("bottom-border");

		gridContainer.appendChild(input);
	}
}

// move to next input when user inputs
for (let row = 0; row < 9; row++) {
	for (let col = 0; col < 9; col++) {
		const input = document.getElementById(`cell-${row}-${col}`);
		input.addEventListener("input", () => {
			if (input.value.length === 1) {
				if (col < 8) {
					const nextInput = document.getElementById(`cell-${row}-${col + 1}`);
					nextInput.focus();
				}
				if (col == 8) {
					const nextInput = document.getElementById(`cell-${row + 1}-${0}`);
					nextInput.focus();
				}
			}
		});
	}
}

// takes inputs from user and store it into an array	
function getdata() {
	
	for (let i = 0; i < 9; i++) {
		for (let j = 0; j < 9; j++) {
			let inputVal = document.getElementById(`cell-${i}-${j}`).value.trim();
			arr[i][j] = /^[1-9]$/.test(inputVal) ? inputVal : '';
		}
	}
	let msg = document.getElementById('errmsg');
	msg.innerHTML = "";

	if (checkgrid(arr)) {
		if (solvegrid(arr, 0, 0)) {
			renderToGrid(); // data
		} else {
			msg.innerHTML = "No solution found!";
		}
	} else {
		msg.innerHTML = "Invalid Sudoku!! Please check your values are proper.";
	}
}



function checkgrid(board) {

	const rows = Array.from({ length: 9 }, () => ({}));
	const cols = Array.from({ length: 9 }, () => ({}));
	const boxes = Array.from({ length: 9 }, () => ({}));

	for (let row = 0; row < 9; row++) {
		for (let col = 0; col < 9; col++) {
			const val = board[row][col];

			if(val === '0') return false;
			if (val === '' || val === ' ') continue; // skip empty cells

			const boxIdx = Math.floor(row / 3) * 3 + Math.floor(col / 3);

			if (rows[row][val] || cols[col][val] || boxes[boxIdx][val]) {
				return false; 
			}

			// Mark value
			rows[row][val] = true;
			cols[col][val] = true;
			boxes[boxIdx][val] = true;
		}
	}

	return true; 
}

function renderToGrid() {
	for (let i = 0; i < 9; i++) {
		for (let j = 0; j < 9; j++) {
			document.getElementById(`cell-${i}-${j}`).value = arr[i][j];
		}
	}
}

function resetgrid(){
	for(let i=0; i<9; i++){
		for(let j=0; j<9; j++){
			const input = document.getElementById(`cell-${i}-${j}`);
			if(input) input.value = '';
			arr[i][j]='';
			
		}
	}
	console.log(arr);

}

function checkcell(arr,r,c,v){
	//check for row
	for(let i=0;i<9;i++){
		if(arr[r][i] == v) return false;
	}
	// check for column
	for(let i=0;i<9;i++){
		if(arr[i][c] == v) return false;
	}
	//check for box
	let sr= 3* Math.floor(r/3);
	let sc= 3* Math.floor(c/3);

	for(let i=sr;i<sr+3;i++){
		for(let j=sc;j<sc+3;j++){
			if(arr[i][j] == v) return false;
		}
	}
	//if not found
	return true;
}

function solvegrid(arr,r,c){
	//check for ending row
	if(r==9){
		console.log(arr);
		return true;
	} 
	//check for ending col
	if(c==9) return solvegrid(arr,r+1,0);
	
	//check for non empty cells
	if(arr[r][c] !== '' ) return solvegrid(arr,r,c+1);
	
	//backtracking ...
	for(let k='1';k<='9';k++){
		if(checkcell(arr,r,c,k)){
			arr[r][c] = k;
			if(solvegrid(arr,r,c+1)) return true;
			arr[r][c]='';
		}
	}
	return false;
}