let products = [
    {
        pic: './images/1.png',
        text: 'Featured',
        title: 'Nairo Series®'
    },
    {
        pic: './images/2.png',
        text: 'New',
        title: 'Kensho Series®'
    },
    {
        pic: './images/3.png',
        text: 'Handmade',
        title: 'Atarashi Series®'
    },

]

let contain = document.querySelector('.bagContain')
let bags = 0

while (bags < products.length) {

    contain.insertAdjacentHTML('beforeend', 
        `
        <div>
        <img src="${products[bags].pic}" alt="choto">
        <p>${products[bags].text}</p>
        <h4>${products[bags].title}</h4>
        </div>
        `
    )

    bags++
}


(() => {
	const target = new Date('February 25, 2026 14:45:45');

	const countdownEl = document.getElementById('countdown');
	const targetEl = document.getElementById('target');
	const statusEl = document.getElementById('status');

	if (!countdownEl) return;

	function pad(num) {
        return String(num).padStart(2, '0');
    }
    
    function update() {
        const now = new Date();
        let diff = target.getTime() - now.getTime();
    
        if (diff <= 0) {
            countdownEl.textContent = '00 d : 00 h : 00 m : 00 s';
            statusEl.textContent = 'Target date reached';
            return false; 
        }
    
        const sec = 1000;
        const minute = sec * 60;
        const hour = minute * 60;
        const day = hour * 24;
    
        const days = Math.floor(diff / day);
        diff %= day;
    
        const hours = Math.floor(diff / hour);
        diff %= hour;
    
        const minutes = Math.floor(diff / minute);
        diff %= minute;
    
        const seconds = Math.floor(diff / sec);
    
        countdownEl.textContent =
            `${pad(days)}d : ${pad(hours)}h : ${pad(minutes)}m : ${pad(seconds)}s`;
    
        return true;
    }
	if (update()) {
		const timerId = setInterval(() => {
			const running = update();
			if (!running) clearInterval(timerId);
		}, 1000);
	}
})();
