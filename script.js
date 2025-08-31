// 日期计算器功能实现

// 验证日期格式 (yyyy/mm/dd)
function validateDateFormat(dateString) {
    const dateRegex = /^\d{4}\/\d{2}\/\d{2}$/;
    if (!dateRegex.test(dateString)) {
        return false;
    }
    
    const parts = dateString.split('/');
    const year = parseInt(parts[0]);
    const month = parseInt(parts[1]);
    const day = parseInt(parts[2]);
    
    // 检查日期是否有效
    const date = new Date(year, month - 1, day);
    return date.getFullYear() === year && 
           date.getMonth() === month - 1 && 
           date.getDate() === day;
}

// 格式化日期为 yyyy/mm/dd
function formatDate(date) {
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const day = String(date.getDate()).padStart(2, '0');
    return `${year}/${month}/${day}`;
}

// 添加天数到指定日期
function addDays(date, days) {
    const result = new Date(date);
    result.setDate(result.getDate() + days);
    return result;
}

// 添加年数到指定日期
function addYears(date, years) {
    const result = new Date(date);
    result.setFullYear(result.getFullYear() + years);
    return result;
}

// 显示错误信息
function showError(inputElement, message) {
    inputElement.classList.add('input-error');
    
    // 移除之前的错误信息
    let errorDiv = inputElement.parentNode.querySelector('.error-message');
    if (!errorDiv) {
        errorDiv = document.createElement('div');
        errorDiv.className = 'error-message';
        inputElement.parentNode.appendChild(errorDiv);
    }
    
    errorDiv.textContent = message;
    errorDiv.style.display = 'block';
}

// 清除错误信息
function clearError(inputElement) {
    inputElement.classList.remove('input-error');
    const errorDiv = inputElement.parentNode.querySelector('.error-message');
    if (errorDiv) {
        errorDiv.style.display = 'none';
    }
}

// 计算香港日期
function calculateHKDates() {
    const dateInput = document.getElementById('hk-date');
    const dateString = dateInput.value.trim();
    
    // 清除之前的错误
    clearError(dateInput);
    
    // 验证日期格式
    if (!validateDateFormat(dateString)) {
        showError(dateInput, '请输入正确的日期格式 (yyyy/mm/dd)');
        return;
    }
    
    // 解析日期
    const parts = dateString.split('/');
    const startDate = new Date(parseInt(parts[0]), parseInt(parts[1]) - 1, parseInt(parts[2]));
    
    // 计算90天和180天后的日期
    const date90Days = addDays(startDate, 90);
    const date180Days = addDays(startDate, 180);
    
    // 显示结果
    document.getElementById('hk-90-days').textContent = formatDate(date90Days);
    document.getElementById('hk-180-days').textContent = formatDate(date180Days);
    
    // 添加成功动画
    const results = document.getElementById('hk-results');
    results.style.animation = 'none';
    results.offsetHeight; // 触发重排
    results.style.animation = 'fadeIn 0.5s ease-in-out';
}

// 计算续签申请日期
function calculateRenewalDates() {
    const dateInput = document.getElementById('renewal-date');
    const dateString = dateInput.value.trim();
    
    // 清除之前的错误
    clearError(dateInput);
    
    // 验证日期格式
    if (!validateDateFormat(dateString)) {
        showError(dateInput, '请输入正确的日期格式 (yyyy/mm/dd)');
        return;
    }
    
    // 解析日期
    const parts = dateString.split('/');
    const startDate = new Date(parseInt(parts[0]), parseInt(parts[1]) - 1, parseInt(parts[2]));
    
    // 计算1年、2年、3年后的日期
    const date1Year = addYears(startDate, 1);
    const date2Years = addYears(startDate, 2);
    const date3Years = addYears(startDate, 3);
    
    // 计算每个日期提前28天的申请日期
    const date1Year28DaysEarly = addDays(date1Year, -28);
    const date2Years28DaysEarly = addDays(date2Years, -28);
    const date3Years28DaysEarly = addDays(date3Years, -28);
    
    // 显示结果
    document.getElementById('renewal-1-year').textContent = formatDate(date1Year);
    document.getElementById('renewal-1-year-28-days').textContent = formatDate(date1Year28DaysEarly);
    document.getElementById('renewal-2-years').textContent = formatDate(date2Years);
    document.getElementById('renewal-2-years-28-days').textContent = formatDate(date2Years28DaysEarly);
    document.getElementById('renewal-3-years').textContent = formatDate(date3Years);
    document.getElementById('renewal-3-years-28-days').textContent = formatDate(date3Years28DaysEarly);
    
    // 添加成功动画
    const results = document.getElementById('renewal-results');
    results.style.animation = 'none';
    results.offsetHeight; // 触发重排
    results.style.animation = 'fadeIn 0.5s ease-in-out';
}

// 添加回车键支持
document.addEventListener('DOMContentLoaded', function() {
    // 香港日期输入框回车键支持
    document.getElementById('hk-date').addEventListener('keypress', function(e) {
        if (e.key === 'Enter') {
            calculateHKDates();
        }
    });
    
    // 续签日期输入框回车键支持
    document.getElementById('renewal-date').addEventListener('keypress', function(e) {
        if (e.key === 'Enter') {
            calculateRenewalDates();
        }
    });
    
    // 输入时清除错误状态
    document.getElementById('hk-date').addEventListener('input', function() {
        clearError(this);
    });
    
    document.getElementById('renewal-date').addEventListener('input', function() {
        clearError(this);
    });
});

// 添加CSS动画
const style = document.createElement('style');
style.textContent = `
    @keyframes fadeIn {
        from {
            opacity: 0;
            transform: translateY(10px);
        }
        to {
            opacity: 1;
            transform: translateY(0);
        }
    }
    
    .results {
        animation: fadeIn 0.5s ease-in-out;
    }
`;
document.head.appendChild(style);

// 添加日期输入辅助功能
function addDateInputHelpers() {
    const inputs = document.querySelectorAll('input[type="text"]');
    
    inputs.forEach(input => {
        // 自动添加斜杠
        input.addEventListener('input', function(e) {
            let value = this.value.replace(/\D/g, ''); // 只保留数字
            
            if (value.length >= 4) {
                value = value.slice(0, 4) + '/' + value.slice(4);
            }
            if (value.length >= 7) {
                value = value.slice(0, 7) + '/' + value.slice(7);
            }
            
            // 限制长度
            if (value.length > 10) {
                value = value.slice(0, 10);
            }
            
            this.value = value;
        });
        
        // 粘贴时格式化
        input.addEventListener('paste', function(e) {
            e.preventDefault();
            let pastedText = (e.clipboardData || window.clipboardData).getData('text');
            pastedText = pastedText.replace(/\D/g, ''); // 只保留数字
            
            if (pastedText.length >= 8) {
                const year = pastedText.slice(0, 4);
                const month = pastedText.slice(4, 6);
                const day = pastedText.slice(6, 8);
                this.value = `${year}/${month}/${day}`;
            } else {
                this.value = pastedText;
            }
        });
    });
}

// 页面加载完成后初始化辅助功能
document.addEventListener('DOMContentLoaded', addDateInputHelpers);
