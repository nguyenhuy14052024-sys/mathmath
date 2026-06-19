document.addEventListener('DOMContentLoaded', function() {
    initializeNavigation();
    initializeSolutions();
    initializeCalculator();
    initializeSignChecker();
    initializeConverter();
});

function initializeNavigation() {
    const navButtons = document.querySelectorAll('.nav-btn');
    const sections = document.querySelectorAll('.content-section');
    
    navButtons.forEach(button => {
        button.addEventListener('click', function() {
            const sectionId = this.getAttribute('data-section');
            
            navButtons.forEach(btn => btn.classList.remove('active'));
            this.classList.add('active');
            
            sections.forEach(section => section.classList.remove('active'));
            document.getElementById(sectionId).classList.add('active');
        });
    });
}

function initializeSolutions() {
    const solutionButtons = document.querySelectorAll('.show-solution-btn');
    
    solutionButtons.forEach(button => {
        button.addEventListener('click', function() {
            const solutionId = this.getAttribute('data-solution');
            const solutionDiv = document.getElementById(`solution-${solutionId}`);
            
            if (solutionDiv.style.display === 'none' || solutionDiv.style.display === '') {
                solutionDiv.style.display = 'block';
                this.textContent = 'Ẩn đáp án';
            } else {
                solutionDiv.style.display = 'none';
                this.textContent = 'Xem đáp án';
            }
        });
    });
}

function initializeCalculator() {
    const calcBtn = document.getElementById('calculate-btn');
    if (!calcBtn) return;
    
    calcBtn.addEventListener('click', function() {
        const angleValue = parseFloat(document.getElementById('angle-value').value);
        const unit = document.getElementById('angle-unit').value;
        const resultDiv = document.getElementById('calc-result');
        
        if (isNaN(angleValue)) {
            resultDiv.innerHTML = 'Vui lòng nhập một số hợp lệ';
            return;
        }
        
        let rad = angleValue;
        if (unit === 'degree') {
            rad = angleValue * Math.PI / 180;
        }
        
        const sinVal = Math.sin(rad);
        const cosVal = Math.cos(rad);
        let tanVal = Math.tan(rad);
        let cotVal = 1 / tanVal;
        
        const sinDisplay = sinVal.toFixed(6);
        const cosDisplay = cosVal.toFixed(6);
        
        let tanDisplay, cotDisplay;
        if (Math.abs(Math.cos(rad)) < 1e-10) {
            tanDisplay = 'Không xác định (cos = 0)';
            cotDisplay = '0';
        } else if (Math.abs(Math.sin(rad)) < 1e-10) {
            tanDisplay = '0';
            cotDisplay = 'Không xác định (sin = 0)';
        } else {
            tanDisplay = tanVal.toFixed(6);
            cotDisplay = cotVal.toFixed(6);
        }
        
        resultDiv.innerHTML = `
            sin(${angleValue}${unit === 'degree' ? '°' : ' rad'}) = ${sinDisplay}<br>
            cos(${angleValue}${unit === 'degree' ? '°' : ' rad'}) = ${cosDisplay}<br>
            tan(${angleValue}${unit === 'degree' ? '°' : ' rad'}) = ${tanDisplay}<br>
            cot(${angleValue}${unit === 'degree' ? '°' : ' rad'}) = ${cotDisplay}
        `;
    });
}

function initializeSignChecker() {
    const signBtn = document.getElementById('sign-btn');
    if (!signBtn) return;
    
    signBtn.addEventListener('click', function() {
        let angleValue = parseFloat(document.getElementById('sign-angle').value);
        const unit = document.getElementById('sign-unit').value;
        const resultDiv = document.getElementById('sign-result');
        
        if (isNaN(angleValue)) {
            resultDiv.innerHTML = 'Vui lòng nhập một số hợp lệ';
            return;
        }
        
        if (unit === 'degree') {
            angleValue = angleValue * Math.PI / 180;
        }
        
        const twoPi = 2 * Math.PI;
        let normalized = angleValue % twoPi;
        if (normalized < 0) normalized += twoPi;
        
        let quadrant = '';
        let sinSign = '', cosSign = '', tanSign = '', cotSign = '';
        
        if (Math.abs(normalized) < 1e-10 || Math.abs(normalized - twoPi) < 1e-10) {
            quadrant = 'trên trục dương Ox (0 hoặc 2π)';
            sinSign = '0';
            cosSign = '1';
            tanSign = '0';
            cotSign = 'không xác định';
        } else if (Math.abs(normalized - Math.PI) < 1e-10) {
            quadrant = 'trên trục âm Ox (π)';
            sinSign = '0';
            cosSign = '-1';
            tanSign = '0';
            cotSign = 'không xác định';
        } else if (Math.abs(normalized - Math.PI/2) < 1e-10) {
            quadrant = 'trên trục dương Oy (π/2)';
            sinSign = '1';
            cosSign = '0';
            tanSign = 'không xác định';
            cotSign = '0';
        } else if (Math.abs(normalized - 3*Math.PI/2) < 1e-10) {
            quadrant = 'trên trục âm Oy (3π/2)';
            sinSign = '-1';
            cosSign = '0';
            tanSign = 'không xác định';
            cotSign = '0';
        } else if (normalized > 0 && normalized < Math.PI/2) {
            quadrant = 'I (0 đến π/2)';
            sinSign = '+';
            cosSign = '+';
            tanSign = '+';
            cotSign = '+';
        } else if (normalized > Math.PI/2 && normalized < Math.PI) {
            quadrant = 'II (π/2 đến π)';
            sinSign = '+';
            cosSign = '-';
            tanSign = '-';
            cotSign = '-';
        } else if (normalized > Math.PI && normalized < 3*Math.PI/2) {
            quadrant = 'III (π đến 3π/2)';
            sinSign = '-';
            cosSign = '-';
            tanSign = '+';
            cotSign = '+';
        } else if (normalized > 3*Math.PI/2 && normalized < twoPi) {
            quadrant = 'IV (3π/2 đến 2π)';
            sinSign = '-';
            cosSign = '+';
            tanSign = '-';
            cotSign = '-';
        }
        
        resultDiv.innerHTML = `
            Góc sau khi chuẩn hóa (0 đến 2π): ${normalized.toFixed(6)} rad<br>
            Nằm ở góc phần tư: ${quadrant}<br>
            Dấu của sin: ${sinSign}<br>
            Dấu của cos: ${cosSign}<br>
            Dấu của tan: ${tanSign}<br>
            Dấu của cot: ${cotSign}
        `;
    });
}

function initializeConverter() {
    const convertBtn = document.getElementById('convert-btn');
    if (!convertBtn) return;
    
    convertBtn.addEventListener('click', function() {
        const value = parseFloat(document.getElementById('convert-value').value);
        const convertFrom = document.getElementById('convert-from').value;
        const resultDiv = document.getElementById('convert-result');
        
        if (isNaN(value)) {
            resultDiv.innerHTML = 'Vui lòng nhập một số hợp lệ';
            return;
        }
        
        if (convertFrom === 'degree') {
            const radian = value * Math.PI / 180;
            resultDiv.innerHTML = `${value}° = ${radian.toFixed(6)} rad`;
        } else {
            const degree = value * 180 / Math.PI;
            resultDiv.innerHTML = `${value} rad = ${degree.toFixed(6)}°`;
        }
    });
}