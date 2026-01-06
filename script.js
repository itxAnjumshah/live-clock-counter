// Clock functionality
function updateClock() {
    // Get time in Pakistani timezone
    const now = new Date();
    const pakistanTime = new Date(now.toLocaleString('en-US', { timeZone: 'Asia/Karachi' }));
    
    // Update time in 12-hour format
    let hours = pakistanTime.getHours();
    const minutes = String(pakistanTime.getMinutes()).padStart(2, '0');
    const seconds = String(pakistanTime.getSeconds()).padStart(2, '0');
    
    const ampm = hours >= 12 ? 'PM' : 'AM';
    hours = hours % 12;
    hours = hours ? hours : 12; // 0 should be 12
    const hoursStr = String(hours).padStart(2, '0');
    
    document.getElementById('clock').textContent = `${hoursStr}:${minutes}:${seconds} ${ampm}`;
    
    // Update date
    const options = { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric', timeZone: 'Asia/Karachi' };
    document.getElementById('date').textContent = now.toLocaleDateString('en-US', options);
    
    // Update analog clock hands
    updateAnalogClock(pakistanTime);
}

// Analog clock animation
function updateAnalogClock(time) {
    const hours = time.getHours();
    const minutes = time.getMinutes();
    const seconds = time.getSeconds();
    
    // Calculate degrees for each hand
    const secondDegrees = (seconds / 60) * 360;
    const minuteDegrees = (minutes / 60) * 360 + (seconds / 60) * 6;
    const hourDegrees = (hours % 12 / 12) * 360 + (minutes / 60) * 30;
    
    // Apply rotation to hands
    document.getElementById('secondHand').style.transform = `translateX(-50%) rotate(${secondDegrees}deg)`;
    document.getElementById('minuteHand').style.transform = `translateX(-50%) rotate(${minuteDegrees}deg)`;
    document.getElementById('hourHand').style.transform = `translateX(-50%) rotate(${hourDegrees}deg)`;
}

// Counter functionality
let counterInterval = null;

function calculateTimeDifference(startTime, endTime) {
    const now = new Date();
    const currentTime = now.getHours() * 3600 + now.getMinutes() * 60 + now.getSeconds();
    
    // Parse start and end times
    const [startHour, startMin] = startTime.split(':').map(Number);
    const [endHour, endMin] = endTime.split(':').map(Number);
    
    const startSeconds = startHour * 3600 + startMin * 60;
    const endSeconds = endHour * 3600 + endMin * 60;
    
    let status = '';
    let difference = 0;
    let statusClass = '';
    
    if (currentTime < startSeconds) {
        // Before start time
        difference = startSeconds - currentTime;
        status = `⏳ Counter will start at ${startTime}`;
        statusClass = 'waiting';
    } else if (currentTime >= startSeconds && currentTime < endSeconds) {
        // Between start and end time
        difference = endSeconds - currentTime;
        status = `✓ Counter Active - Time remaining until ${endTime}`;
        statusClass = 'active';
    } else {
        // After end time
        difference = 0;
        status = `✓ Counter Completed! End time ${endTime} has passed.`;
        statusClass = 'completed';
    }
    
    return { difference, status, statusClass };
}

function updateCounter() {
    const startTime = document.getElementById('startTime').value;
    const endTime = document.getElementById('endTime').value;
    
    if (!startTime || !endTime) {
        return;
    }
    
    const { difference, status, statusClass } = calculateTimeDifference(startTime, endTime);
    
    // Calculate hours, minutes, seconds
    const hours = Math.floor(difference / 3600);
    const minutes = Math.floor((difference % 3600) / 60);
    const seconds = difference % 60;
    
    // Update counter display
    document.getElementById('hours').textContent = String(hours).padStart(2, '0');
    document.getElementById('minutes').textContent = String(minutes).padStart(2, '0');
    document.getElementById('seconds').textContent = String(seconds).padStart(2, '0');
    
    // Update status
    const statusElement = document.getElementById('status');
    statusElement.textContent = status;
    statusElement.className = `status ${statusClass}`;
}

function startCounter() {
    const startTime = document.getElementById('startTime').value;
    const endTime = document.getElementById('endTime').value;
    
    if (!startTime || !endTime) {
        alert('Please select both start and end times');
        return;
    }
    
    // Clear any existing interval
    if (counterInterval) {
        clearInterval(counterInterval);
    }
    
    // Update immediately
    updateCounter();
    
    // Update every second
    counterInterval = setInterval(updateCounter, 1000);
}

// Event listeners
document.getElementById('startCounter').addEventListener('click', startCounter);

// Auto-set times based on current time
function autoSetTimes() {
    const now = new Date();
    const pakistanTime = new Date(now.toLocaleString('en-US', { timeZone: 'Asia/Karachi' }));
    const currentHour = pakistanTime.getHours();
    const currentMinute = pakistanTime.getMinutes();
    
    // Set start time to current time (in 24-hour format for input)
    const startTimeStr = `${String(currentHour).padStart(2, '0')}:${String(currentMinute).padStart(2, '0')}`;
    document.getElementById('startTime').value = startTimeStr;
    
    // Set end time to 12 hours from now
    let endHour = currentHour + 12;
    let endMinute = currentMinute;
    
    // If end time goes beyond midnight, cap it at 23:59
    if (endHour >= 24) {
        endHour = 23;
        endMinute = 59;
    }
    
    const endTimeStr = `${String(endHour).padStart(2, '0')}:${String(endMinute).padStart(2, '0')}`;
    document.getElementById('endTime').value = endTimeStr;
}

// Initialize clock
updateClock();
setInterval(updateClock, 1000);

// Auto-set times and start counter
autoSetTimes();
startCounter();