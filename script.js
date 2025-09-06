class Calculator {
    constructor(previousOperandElement, currentOperandElement) {
        this.previousOperandElement = previousOperandElement;
        this.currentOperandElement = currentOperandElement;
        this.memory = 0;
        this.history = [];
        this.clear();
    }

    clear() {
        this.currentOperand = '';
        this.previousOperand = '';
        this.operation = undefined;
        this.updateDisplay();
    }

    clearEntry() {
        this.currentOperand = '';
        this.updateDisplay();
    }

    delete() {
        this.currentOperand = this.currentOperand.toString().slice(0, -1);
        this.updateDisplay();
    }

    appendNumber(number) {
        if (number === '.' && this.currentOperand.includes('.')) return;
        this.currentOperand = this.currentOperand.toString() + number.toString();
        this.updateDisplay();
    }

    chooseOperation(operation) {
        if (this.currentOperand === '') return;
        if (this.previousOperand !== '') {
            this.compute();
        }
        this.operation = operation;
        this.previousOperand = this.currentOperand;
        this.currentOperand = '';
        this.updateDisplay();
    }

    compute() {
        let computation;
        const prev = parseFloat(this.previousOperand);
        const current = parseFloat(this.currentOperand);
        
        if (isNaN(prev) || isNaN(current)) return;
        
        switch (this.operation) {
            case '+':
                computation = prev + current;
                break;
            case '-':
                computation = prev - current;
                break;
            case '×':
                computation = prev * current;
                break;
            case '÷':
                if (current === 0) {
                    alert('Ошибка: Деление на ноль!');
                    return;
                }
                computation = prev / current;
                break;
            default:
                return;
        }
        
        // Добавляем в историю
        this.addToHistory(prev, this.operation, current, computation);
        
        // Отображаем операцию и результат
        const operationString = `${this.getDisplayNumber(prev)} ${this.operation} ${this.getDisplayNumber(current)}`;
        this.updateDisplayWithResult(operationString, computation);
        
        this.currentOperand = computation;
        this.operation = undefined;
        this.previousOperand = '';
    }

    getDisplayNumber(number) {
        const stringNumber = number.toString();
        const integerDigits = parseFloat(stringNumber.split('.')[0]);
        const decimalDigits = stringNumber.split('.')[1];
        let integerDisplay;
        
        if (isNaN(integerDigits)) {
            integerDisplay = '';
        } else {
            integerDisplay = integerDigits.toLocaleString('ru-RU', { maximumFractionDigits: 0 });
        }
        
        if (decimalDigits != null) {
            return `${integerDisplay}.${decimalDigits}`;
        } else {
            return integerDisplay;
        }
    }

    updateDisplay() {
        this.currentOperandElement.innerText = this.getDisplayNumber(this.currentOperand) || '0';
        
        if (this.operation != null) {
            this.previousOperandElement.innerText = 
                `${this.getDisplayNumber(this.previousOperand)} ${this.operation}`;
        } else {
            this.previousOperandElement.innerText = '';
        }
    }

    updateDisplayWithResult(operation, result) {
        this.currentOperandElement.innerText = this.getDisplayNumber(result) || '0';
        this.previousOperandElement.innerText = operation;
    }

    // Функции памяти
    memoryAdd() {
        this.memory += parseFloat(this.currentOperand) || 0;
    }

    memorySubtract() {
        this.memory -= parseFloat(this.currentOperand) || 0;
    }

    memoryClear() {
        this.memory = 0;
        this.clearHistory();
    }

    memoryRecall() {
        this.currentOperand = this.memory.toString();
        this.updateDisplay();
    }

    // Математические функции
    squareRoot() {
        const current = parseFloat(this.currentOperand);
        if (current >= 0) {
            this.currentOperand = Math.sqrt(current).toString();
            this.updateDisplay();
        } else {
            alert('Ошибка: Отрицательное число под корнем!');
        }
    }

    percentage() {
        const current = parseFloat(this.currentOperand);
        this.currentOperand = (current / 100).toString();
        this.updateDisplay();
    }

    toggleSign() {
        if (this.currentOperand !== '') {
            this.currentOperand = (parseFloat(this.currentOperand) * -1).toString();
            this.updateDisplay();
        }
    }

    markUp() {
        // Mark Up функция - расчет наценки
        const current = parseFloat(this.currentOperand);
        if (this.previousOperand !== '') {
            const prev = parseFloat(this.previousOperand);
            const markup = ((current - prev) / prev) * 100;
            this.currentOperand = markup.toString();
            this.updateDisplay();
        }
    }

    taxFunction() {
        // Функция для налоговых расчетов (00-0)
        const current = parseFloat(this.currentOperand);
        // Простая налоговая функция - добавляет 20% (НДС)
        const tax = current * 0.2;
        const result = current + tax;
        this.addToHistory(current, 'налог 20%', 0, result);
        this.currentOperand = result.toString();
        this.updateDisplay();
    }

    // Методы для работы с историей
    addToHistory(prev, operation, current, result) {
        const historyItem = {
            id: Date.now(),
            operation: `${prev} ${operation} ${current}`,
            result: result,
            timestamp: new Date().toLocaleTimeString()
        };
        
        this.history.unshift(historyItem);
        
        // Ограничиваем историю 50 записями
        if (this.history.length > 50) {
            this.history = this.history.slice(0, 50);
        }
        
        this.updateHistoryDisplay();
    }

    updateHistoryDisplay() {
        const historyList = document.getElementById('history-list');
        
        if (this.history.length === 0) {
            historyList.innerHTML = '<div class="history-empty">История пуста</div>';
            return;
        }
        
        historyList.innerHTML = this.history.map(item => `
            <div class="history-item">
                <div class="history-operation">${item.operation}</div>
                <div class="history-result">= ${this.getDisplayNumber(item.result)}</div>
                <div style="font-size: 0.8rem; color: rgba(255,255,255,0.6); margin-top: 5px;">${item.timestamp}</div>
            </div>
        `).join('');
    }

    clearHistory() {
        this.history = [];
        this.updateHistoryDisplay();
    }

    // Функция салюта
    fireworks() {
        // Создаем контейнер для фейерверка
        const fireworksContainer = document.createElement('div');
        fireworksContainer.style.position = 'fixed';
        fireworksContainer.style.top = '0';
        fireworksContainer.style.left = '0';
        fireworksContainer.style.width = '100%';
        fireworksContainer.style.height = '100%';
        fireworksContainer.style.pointerEvents = 'none';
        fireworksContainer.style.zIndex = '9999';
        fireworksContainer.style.overflow = 'hidden';
        document.body.appendChild(fireworksContainer);

        // Создаем несколько больших фейерверков
        const fireworkCount = 8;
        for (let i = 0; i < fireworkCount; i++) {
            setTimeout(() => {
                this.createAdvancedFirework(fireworksContainer);
            }, i * 800);
        }

        // Удаляем контейнер через 8 секунд
        setTimeout(() => {
            if (document.body.contains(fireworksContainer)) {
                document.body.removeChild(fireworksContainer);
            }
        }, 8000);

        // Добавляем звуковой эффект
        this.playFireworkSound();
    }

    createAdvancedFirework(container) {
        // Создаем ракету
        const rocket = document.createElement('div');
        rocket.style.position = 'absolute';
        rocket.style.width = '4px';
        rocket.style.height = '20px';
        rocket.style.background = 'linear-gradient(to top, #ff6b6b, #fdcb6e)';
        rocket.style.borderRadius = '2px';
        rocket.style.left = Math.random() * (window.innerWidth - 4) + 'px';
        rocket.style.top = window.innerHeight + 'px';
        rocket.style.boxShadow = '0 0 10px #ff6b6b';
        container.appendChild(rocket);

        // Анимация полета ракеты
        const targetY = Math.random() * (window.innerHeight * 0.6) + 50;
        const targetX = Math.random() * (window.innerWidth - 100) + 50;
        
        rocket.animate([
            { 
                transform: 'translateY(0) rotate(0deg)',
                opacity: 1
            },
            { 
                transform: `translateY(-${window.innerHeight - targetY + 20}px) rotate(360deg)`,
                opacity: 0.8
            }
        ], {
            duration: 1500,
            easing: 'ease-out'
        }).onfinish = () => {
            // Взрыв фейерверка
            this.explodeFirework(container, targetX, targetY);
            if (rocket.parentNode) {
                rocket.parentNode.removeChild(rocket);
            }
        };
    }

    explodeFirework(container, x, y) {
        const particleCount = 60;
        const colors = ['#ff6b6b', '#fdcb6e', '#6c5ce7', '#a29bfe', '#fd79a8', '#e84393', '#00b894', '#00a085'];
        
        for (let i = 0; i < particleCount; i++) {
            const particle = document.createElement('div');
            particle.style.position = 'absolute';
            particle.style.width = '6px';
            particle.style.height = '6px';
            particle.style.borderRadius = '50%';
            particle.style.left = x + 'px';
            particle.style.top = y + 'px';
            
            const color = colors[Math.floor(Math.random() * colors.length)];
            particle.style.background = color;
            particle.style.boxShadow = `0 0 15px ${color}, 0 0 30px ${color}`;
            
            container.appendChild(particle);

            // Случайное направление и скорость
            const angle = (Math.PI * 2 * i) / particleCount + Math.random() * 0.5;
            const velocity = 50 + Math.random() * 100;
            const gravity = 0.5;
            const friction = 0.98;
            
            let vx = Math.cos(angle) * velocity;
            let vy = Math.sin(angle) * velocity;
            let px = x;
            let py = y;
            
            const animateParticle = () => {
                vx *= friction;
                vy = vy * friction + gravity;
                px += vx * 0.1;
                py += vy * 0.1;
                
                particle.style.left = px + 'px';
                particle.style.top = py + 'px';
                particle.style.opacity = Math.max(0, 1 - (py - y) / 200);
                
                if (py < window.innerHeight + 50 && particle.style.opacity > 0) {
                    requestAnimationFrame(animateParticle);
                } else {
                    if (particle.parentNode) {
                        particle.parentNode.removeChild(particle);
                    }
                }
            };
            
            requestAnimationFrame(animateParticle);
        }

        // Добавляем вспышку взрыва
        const flash = document.createElement('div');
        flash.style.position = 'absolute';
        flash.style.left = (x - 50) + 'px';
        flash.style.top = (y - 50) + 'px';
        flash.style.width = '100px';
        flash.style.height = '100px';
        flash.style.borderRadius = '50%';
        flash.style.background = 'radial-gradient(circle, rgba(255,255,255,0.8) 0%, rgba(255,107,107,0.6) 50%, transparent 100%)';
        flash.style.pointerEvents = 'none';
        container.appendChild(flash);

        flash.animate([
            { transform: 'scale(0)', opacity: 1 },
            { transform: 'scale(1)', opacity: 0.8 },
            { transform: 'scale(2)', opacity: 0 }
        ], {
            duration: 600,
            easing: 'ease-out'
        }).onfinish = () => {
            if (flash.parentNode) {
                flash.parentNode.removeChild(flash);
            }
        };
    }

    getRandomColor() {
        const colors = ['#00b894', '#00a085', '#ff6b6b', '#fdcb6e', '#6c5ce7', '#a29bfe', '#fd79a8', '#e84393'];
        return colors[Math.floor(Math.random() * colors.length)];
    }

    playFireworkSound() {
        try {
            const audioContext = new (window.AudioContext || window.webkitAudioContext)();
            
            // Создаем несколько звуков для реалистичности
            for (let i = 0; i < 3; i++) {
                setTimeout(() => {
                    this.createFireworkSound(audioContext);
                }, i * 200);
            }
        } catch (e) {
            // Игнорируем ошибки аудио
        }
    }

    createFireworkSound(audioContext) {
        // Создаем шум для взрыва
        const bufferSize = audioContext.sampleRate * 0.5; // 0.5 секунды
        const buffer = audioContext.createBuffer(1, bufferSize, audioContext.sampleRate);
        const output = buffer.getChannelData(0);
        
        // Генерируем белый шум
        for (let i = 0; i < bufferSize; i++) {
            output[i] = (Math.random() * 2 - 1) * 0.3;
        }
        
        const whiteNoise = audioContext.createBufferSource();
        whiteNoise.buffer = buffer;
        
        const gainNode = audioContext.createGain();
        const filter = audioContext.createBiquadFilter();
        
        filter.type = 'lowpass';
        filter.frequency.setValueAtTime(1000, audioContext.currentTime);
        filter.frequency.exponentialRampToValueAtTime(100, audioContext.currentTime + 0.5);
        
        gainNode.gain.setValueAtTime(0.1, audioContext.currentTime);
        gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + 0.5);
        
        whiteNoise.connect(filter);
        filter.connect(gainNode);
        gainNode.connect(audioContext.destination);
        
        whiteNoise.start(audioContext.currentTime);
        whiteNoise.stop(audioContext.currentTime + 0.5);
    }
}

// Инициализация калькулятора
const previousOperandElement = document.getElementById('previous-operand');
const currentOperandElement = document.getElementById('current-operand');

const calculator = new Calculator(previousOperandElement, currentOperandElement);

// Поддержка клавиатуры
document.addEventListener('keydown', function(event) {
    const key = event.key;
    
    // Цифры и точка
    if ((key >= '0' && key <= '9') || key === '.') {
        calculator.appendNumber(key);
    }
    
    // Операции
    if (key === '+' || key === '-') {
        calculator.chooseOperation(key);
    }
    
    if (key === '*') {
        calculator.chooseOperation('×');
    }
    
    if (key === '/') {
        event.preventDefault(); // Предотвращаем поиск в браузере
        calculator.chooseOperation('÷');
    }
    
    // Равно
    if (key === 'Enter' || key === '=') {
        calculator.compute();
    }
    
    // Очистка
    if (key === 'Escape' || key === 'c' || key === 'C') {
        calculator.clear();
    }
    
    // Удаление
    if (key === 'Backspace') {
        calculator.delete();
    }
    
    // Дополнительные функции
    if (key === 'r' || key === 'R') {
        calculator.squareRoot();
    }
    
    if (key === '%') {
        calculator.percentage();
    }
    
    if (key === 'm' || key === 'M') {
        calculator.memoryAdd();
    }
});

// Анимация при нажатии кнопок
document.querySelectorAll('.btn').forEach(button => {
    button.addEventListener('click', function() {
        this.style.transform = 'scale(0.95)';
        setTimeout(() => {
            this.style.transform = '';
        }, 100);
    });
});

// Дополнительные функции для улучшения UX
function addHoverEffects() {
    const buttons = document.querySelectorAll('.btn');
    
    buttons.forEach(button => {
        button.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-2px)';
        });
        
        button.addEventListener('mouseleave', function() {
            this.style.transform = '';
        });
    });
}

// Инициализация дополнительных эффектов
addHoverEffects();

// Функция для форматирования больших чисел
function formatNumber(num) {
    if (num >= 1e12) {
        return (num / 1e12).toFixed(2) + 'T';
    } else if (num >= 1e9) {
        return (num / 1e9).toFixed(2) + 'B';
    } else if (num >= 1e6) {
        return (num / 1e6).toFixed(2) + 'M';
    } else if (num >= 1e3) {
        return (num / 1e3).toFixed(2) + 'K';
    }
    return num.toString();
}

// Обновляем метод getDisplayNumber для поддержки больших чисел
Calculator.prototype.getDisplayNumber = function(number) {
    const stringNumber = number.toString();
    const integerDigits = parseFloat(stringNumber.split('.')[0]);
    const decimalDigits = stringNumber.split('.')[1];
    let integerDisplay;
    
    if (isNaN(integerDigits)) {
        integerDisplay = '';
    } else {
        // Используем форматирование для больших чисел
        if (Math.abs(integerDigits) >= 1e12) {
            integerDisplay = formatNumber(integerDigits);
        } else {
            integerDisplay = integerDigits.toLocaleString('ru-RU', { maximumFractionDigits: 0 });
        }
    }
    
    if (decimalDigits != null) {
        return `${integerDisplay}.${decimalDigits}`;
    } else {
        return integerDisplay;
    }
};

// Добавляем звуковые эффекты (опционально)
function playClickSound() {
    // Создаем простой звуковой эффект
    const audioContext = new (window.AudioContext || window.webkitAudioContext)();
    const oscillator = audioContext.createOscillator();
    const gainNode = audioContext.createGain();
    
    oscillator.connect(gainNode);
    gainNode.connect(audioContext.destination);
    
    oscillator.frequency.setValueAtTime(800, audioContext.currentTime);
    oscillator.type = 'sine';
    
    gainNode.gain.setValueAtTime(0.1, audioContext.currentTime);
    gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + 0.1);
    
    oscillator.start(audioContext.currentTime);
    oscillator.stop(audioContext.currentTime + 0.1);
}

// Добавляем звуковые эффекты к кнопкам (можно отключить)
// document.querySelectorAll('.btn').forEach(button => {
//     button.addEventListener('click', playClickSound);
// });
