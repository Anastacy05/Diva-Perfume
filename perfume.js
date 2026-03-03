const perfumes = [
	{
		name: 'golden',
		color: '#DAA520',
		bg: "url(\"images/perfume1.png\")"
	},
	{
		name: 'brown',
		color: '#8B4513',
		bg: "url(\"images/perfume2.png\")"
	},
	{
		name: 'red',
		color: '#B22222',
		bg: "url(\"images/perfume3.png\")"
	},
	{
		name: 'black',
		color: '#000',
		bg: "url(\"images/perfume4.png\")"
	},
	{
		name: 'green',
		color: '#228B22',
		bg: "url(\"images/perfume5.png\")"
	},
	{
		name: 'white',
		color: '#F8F8FF',
		bg: "url(\"images/perfume6.png\")"
	}
];

let currentIndex = 0;
const perfumeKeys = Object.keys(perfumes);
let isTurning = false;

function changePerfume(newPerfume) {
	const perfume = perfumes[newPerfume];
	
	const flippers = document.querySelectorAll('.flipper');
	const fronts = document.querySelectorAll('.front');
	const backs = document.querySelectorAll('.back');
	
	if (flippers[0].classList.contains('turn')) {
		console.log('retourner');
		fronts.forEach(f => f.style.backgroundImage = perfume.bg);
		document.documentElement.style.setProperty('--color', perfume.color);
		flippers.forEach((flipper, index) => { flipper.style.animationDelay = `${(5-index) * 0.2}s`});
		flippers.forEach(flip => flip.style.transform = 'rotateY(180deg)');
		flippers.forEach(flip => flip.classList.add('return'));
		flippers.forEach(flip => flip.classList.remove('turn'));
	} else {
		console.log('tourner');
		backs.forEach(b => b.style.backgroundImage = perfume.bg);
		document.documentElement.style.setProperty('--color', perfume.color);
		flippers.forEach((flipper, index) => { flipper.style.animationDelay = `${index * 0.2}s`});
		flippers.forEach(flip => flip.style.transform = 'rotateY(0deg)');
		flippers.forEach(flip => flip.classList.add('turn'));
		flippers.forEach(flip => flip.classList.remove('return'));
	}
	
}

document.getElementById('golden').addEventListener('click', () => {
	if (currentIndex != 0 && !isTurning) {
		console.log('Changement de parfum : Golden');
		document.getElementById(perfumes[perfumeKeys[currentIndex]].name).classList.remove('active');
		currentIndex = 0;
		document.getElementById(perfumes[perfumeKeys[currentIndex]].name).classList.add('active');
		isTurning = true;
		changePerfume(perfumeKeys[currentIndex]);
		setTimeout(() => {isTurning = false}, 2000);
	}
});

document.getElementById('brown').addEventListener('click', () => {
	if (currentIndex != 1 && !isTurning) {
		console.log('Changement de parfum : Brown');
		document.getElementById(perfumes[perfumeKeys[currentIndex]].name).classList.remove('active');
		currentIndex = 1;
		document.getElementById(perfumes[perfumeKeys[currentIndex]].name).classList.add('active');
		isTurning = true;
		changePerfume(perfumeKeys[currentIndex]);
		setTimeout(() => {isTurning = false}, 2000);
	}
});

document.getElementById('red').addEventListener('click', () => {
	if (currentIndex != 2 && !isTurning) {
		console.log('Changement de parfum : Red');
		document.getElementById(perfumes[perfumeKeys[currentIndex]].name).classList.remove('active');
		currentIndex = 2;
		document.getElementById(perfumes[perfumeKeys[currentIndex]].name).classList.add('active');
		isTurning = true;
		changePerfume(perfumeKeys[currentIndex]);
		setTimeout(() => {isTurning = false}, 2000);
	}
});

document.getElementById('black').addEventListener('click', () => {
	if (currentIndex != 3 && !isTurning) {
		console.log('Changement de parfum : Black');
		document.getElementById(perfumes[perfumeKeys[currentIndex]].name).classList.remove('active');
		currentIndex = 3;
		document.getElementById(perfumes[perfumeKeys[currentIndex]].name).classList.add('active');
		isTurning = true;
		changePerfume(perfumeKeys[currentIndex]);
		setTimeout(() => {isTurning = false}, 2000);
	}
});

document.getElementById('green').addEventListener('click', () => {
	if (currentIndex != 4 && !isTurning) {
		console.log('Changement de parfum : Green');
		document.getElementById(perfumes[perfumeKeys[currentIndex]].name).classList.remove('active');
		currentIndex = 4;
		document.getElementById(perfumes[perfumeKeys[currentIndex]].name).classList.add('active');
		isTurning = true;
		changePerfume(perfumeKeys[currentIndex]);
		setTimeout(() => {isTurning = false}, 2000);
	}
});

document.getElementById('white').addEventListener('click', () => {
	if (currentIndex != 5 && !isTurning) {
		console.log('Changement de parfum : White');
		document.getElementById(perfumes[perfumeKeys[currentIndex]].name).classList.remove('active');
		currentIndex = 5;
		document.getElementById(perfumes[perfumeKeys[currentIndex]].name).classList.add('active');
		isTurning = true;
		changePerfume(perfumeKeys[currentIndex]);
		setTimeout(() => {isTurning = false}, 2000);
	}
});
