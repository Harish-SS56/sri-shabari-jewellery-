// Initialize app on page load
document.addEventListener('DOMContentLoaded', function() {
    initializeDateTime();
    setupEventListeners();
});

// Set current date and time as defaults
function initializeDateTime() {
    const now = new Date();
    
    // Set date
    const dateInput = document.getElementById('posterDate');
    const year = now.getFullYear();
    const month = String(now.getMonth() + 1).padStart(2, '0');
    const day = String(now.getDate()).padStart(2, '0');
    dateInput.value = `${year}-${month}-${day}`;
    
    // Set time
    const timeInput = document.getElementById('posterTime');
    const hours = String(now.getHours()).padStart(2, '0');
    const minutes = String(now.getMinutes()).padStart(2, '0');
    timeInput.value = `${hours}:${minutes}`;
}

// Auto-calculate GST functions
function calculateGoldWithGst() {
    const baseRate = parseFloat(document.getElementById('goldWithoutGST').value);
    const gstPercent = parseFloat(document.getElementById('goldGstPercent').value);
    const goldWithGSTInput = document.getElementById('goldWithGST');
    
    if (baseRate && gstPercent >= 0) {
        const gstAmount = (baseRate * gstPercent) / 100;
        const withGst = baseRate + gstAmount;
        goldWithGSTInput.value = withGst.toFixed(2);
    }
}

function calculateSilverWithGst() {
    const baseRate = parseFloat(document.getElementById('silverWithoutGST').value);
    const gstPercent = parseFloat(document.getElementById('silverGstPercent').value);
    const silverWithGSTInput = document.getElementById('silverWithGST');
    
    if (baseRate && gstPercent >= 0) {
        const gstAmount = (baseRate * gstPercent) / 100;
        const withGst = baseRate + gstAmount;
        silverWithGSTInput.value = withGst.toFixed(2);
    }
}

// Setup all event listeners
function setupEventListeners() {
    document.getElementById('generateBtn').addEventListener('click', generatePoster);
    document.getElementById('shareBtn').addEventListener('click', shareToWhatsApp);
    document.getElementById('downloadBtn').addEventListener('click', downloadImage);
    document.getElementById('editBtn').addEventListener('click', editDetails);
    
    // Auto-calculation event listeners
    document.getElementById('goldWithoutGST').addEventListener('input', calculateGoldWithGst);
    document.getElementById('goldGstPercent').addEventListener('input', calculateGoldWithGst);
    document.getElementById('silverWithoutGST').addEventListener('input', calculateSilverWithGst);
    document.getElementById('silverGstPercent').addEventListener('input', calculateSilverWithGst);
}

// Validate form inputs
function validateInputs() {
    const goldWithoutGST = document.getElementById('goldWithoutGST').value;
    const silverWithoutGST = document.getElementById('silverWithoutGST').value;
    const goldWithGST = document.getElementById('goldWithGST').value;
    const silverWithGST = document.getElementById('silverWithGST').value;
    const posterDate = document.getElementById('posterDate').value;
    const posterTime = document.getElementById('posterTime').value;

    // Check if at least one section has data
    const hasWithoutGST = goldWithoutGST || silverWithoutGST;
    const hasWithGST = goldWithGST || silverWithGST;
    
    if (!hasWithoutGST && !hasWithGST) {
        alert('Please enter at least one rate (gold or silver)');
        return false;
    }

    if (!posterDate || !posterTime) {
        alert('Please select date and time');
        return false;
    }

    return true;
}

// Format date for display (DD-MM-YYYY)
function formatDate(dateString) {
    const date = new Date(dateString);
    const day = String(date.getDate()).padStart(2, '0');
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const year = date.getFullYear();
    return `${day}-${month}-${year}`;
}

// Format time for display (HH:MM AM/PM)
function formatTime(timeString) {
    const [hours, minutes] = timeString.split(':');
    let hour = parseInt(hours);
    const ampm = hour >= 12 ? 'PM' : 'AM';
    hour = hour % 12 || 12;
    return `${String(hour).padStart(2, '0')}:${minutes} ${ampm}`;
}

// Generate the poster
async function generatePoster() {
    if (!validateInputs()) {
        return;
    }

    const btn = document.getElementById('generateBtn');
    btn.disabled = true;
    btn.textContent = 'Generating...';

    try {
        // Get all input values
        const goldWithoutGST = document.getElementById('goldWithoutGST').value;
        const silverWithoutGST = document.getElementById('silverWithoutGST').value;
        const goldWithGST = document.getElementById('goldWithGST').value;
        const silverWithGST = document.getElementById('silverWithGST').value;
        
        const posterDate = document.getElementById('posterDate').value;
        const posterTime = document.getElementById('posterTime').value;
        const customMessage = document.getElementById('customMessage').value.trim();

        // Format date and time
        const formattedDate = formatDate(posterDate);
        const formattedTime = formatTime(posterTime);

        // Create canvas and draw poster
        const canvas = document.getElementById('posterCanvas');
        const ctx = canvas.getContext('2d');

        // Calculate dynamic height based on actual content
        const hasWithoutGST = goldWithoutGST || silverWithoutGST;
        const hasWithGST = goldWithGST || silverWithGST;
        const sectionsCount = (hasWithoutGST ? 1 : 0) + (hasWithGST ? 1 : 0);
        
        // Base: logo (480) + title (280) + date/time (290) + padding (200) = 1250
        let dynamicHeight = 1250;
        
        // Add height for each section with rates
        if (hasWithoutGST) {
            const itemCount = (goldWithoutGST ? 1 : 0) + (silverWithoutGST ? 1 : 0);
            dynamicHeight += 90 + (itemCount * 95) + 40; // Section title + items + spacing
        }
        if (hasWithGST) {
            const itemCount = (goldWithGST ? 1 : 0) + (silverWithGST ? 1 : 0);
            dynamicHeight += 90 + (itemCount * 95) + 40;
        }
        
        // Add space for custom message if present
        if (customMessage) {
            const lines = customMessage.split('\n').length;
            dynamicHeight += 90 + (lines * 60) + 40; // Separator + text + padding
        }
        
        // Always use 9:16 ratio - set width to 1080
        canvas.width = 1080;
        canvas.height = Math.round((canvas.width * 16) / 9); // Force 9:16 ratio
        
        // If calculated height is less than 9:16, use calculated; otherwise maintain ratio
        if (dynamicHeight < canvas.height) {
            canvas.height = dynamicHeight;
        }

        // Background - Premium gradient
        const gradient = ctx.createLinearGradient(0, 0, 0, canvas.height);
        gradient.addColorStop(0, '#f8f9fa');
        gradient.addColorStop(0.5, '#ffffff');
        gradient.addColorStop(1, '#f8f9fa');
        ctx.fillStyle = gradient;
        ctx.fillRect(0, 0, canvas.width, canvas.height);

        // Add subtle border
        ctx.strokeStyle = '#c9a961';
        ctx.lineWidth = 8;
        ctx.strokeRect(20, 20, canvas.width - 40, canvas.height - 40);

        // Load and draw logo
        await drawLogo(ctx, canvas.width);

        // Draw all text content
        let yPosition = 530;
        
        // Title
        yPosition = drawTitle(ctx, canvas.width, yPosition);
        
        // Without GST section (only if data provided)
        if (goldWithoutGST || silverWithoutGST) {
            yPosition = await drawSection(ctx, canvas.width, yPosition, 'Without GST', goldWithoutGST, silverWithoutGST);
        }
        
        // With GST section (only if data provided)
        if (goldWithGST || silverWithGST) {
            yPosition = await drawSection(ctx, canvas.width, yPosition, 'With GST', goldWithGST, silverWithGST);
        }
        
        // Date and Time
        yPosition = drawDateTime(ctx, canvas.width, yPosition, formattedDate, formattedTime);
        
        // Custom message (only if provided)
        if (customMessage) {
            drawCustomMessage(ctx, canvas.width, yPosition, customMessage);
        }

        // Show preview section
        document.getElementById('previewSection').style.display = 'block';
        
        // Scroll to preview
        document.getElementById('previewSection').scrollIntoView({ behavior: 'smooth', block: 'start' });

    } catch (error) {
        console.error('Error generating poster:', error);
        alert('Error generating poster. Please make sure the logo.png file is in the same folder.');
    } finally {
        btn.disabled = false;
        btn.textContent = 'Generate Poster';
    }
}

// Draw logo on canvas
function drawLogo(ctx, canvasWidth) {
    return new Promise((resolve, reject) => {
        const logoImg = new Image();
        logoImg.onload = function() {
            // Calculate logo dimensions (maintain aspect ratio)
            const maxLogoWidth = 480;
            const maxLogoHeight = 380;
            let logoWidth = logoImg.width;
            let logoHeight = logoImg.height;
            
            // Scale down if needed
            if (logoWidth > maxLogoWidth) {
                const ratio = maxLogoWidth / logoWidth;
                logoWidth = maxLogoWidth;
                logoHeight = logoHeight * ratio;
            }
            if (logoHeight > maxLogoHeight) {
                const ratio = maxLogoHeight / logoHeight;
                logoHeight = maxLogoHeight;
                logoWidth = logoWidth * ratio;
            }
            
            // Center logo
            const logoX = (canvasWidth - logoWidth) / 2;
            const logoY = 100;
            
            ctx.drawImage(logoImg, logoX, logoY, logoWidth, logoHeight);
            resolve();
        };
        logoImg.onerror = function() {
            // Draw placeholder if logo not found
            ctx.fillStyle = '#c9a961';
            ctx.font = 'bold 60px Arial';
            ctx.textAlign = 'center';
            ctx.fillText('SRI SHABARI', canvasWidth / 2, 150);
            ctx.fillText('JEWELLERY', canvasWidth / 2, 220);
            resolve();
        };
        logoImg.src = 'logo.png';
    });
}

// Draw title section
function drawTitle(ctx, canvasWidth, yPosition) {
    ctx.fillStyle = '#2c3e50';
    ctx.font = 'bold 76px Arial';
    ctx.textAlign = 'center';
    ctx.fillText('SRI SHABARI JEWELLERY', canvasWidth / 2, yPosition);
    
    ctx.font = '58px Arial';
    ctx.fillStyle = '#c9a961';
    ctx.fillText('Gold & Silver Rate', canvasWidth / 2, yPosition + 95);
    
    // Decorative line
    ctx.strokeStyle = '#c9a961';
    ctx.lineWidth = 5;
    ctx.beginPath();
    ctx.moveTo(160, yPosition + 145);
    ctx.lineTo(canvasWidth - 160, yPosition + 145);
    ctx.stroke();
    
    return yPosition + 210;
}

// Draw a rate section (Without GST or With GST)
function drawSection(ctx, canvasWidth, yPosition, sectionTitle, goldRate, silverRate) {
    return new Promise((resolve) => {
        // Section title
        ctx.fillStyle = '#8b7332';
        ctx.font = 'bold 56px Arial';
        ctx.textAlign = 'center';
        ctx.fillText(`(${sectionTitle})`, canvasWidth / 2, yPosition);
        
        yPosition += 90;
        
        // Only draw gold if value provided
        if (goldRate) {
            // Load gold icon
            const goldIcon = new Image();
            goldIcon.onload = function() {
                // Draw gold icon (bigger size - 60x60)
                ctx.drawImage(goldIcon, 110, yPosition - 42, 60, 60);
                
                // Gold rate text
                ctx.fillStyle = '#2c3e50';
                ctx.font = '62px Arial';
                ctx.textAlign = 'left';
                ctx.fillText('Gold', 185, yPosition);
                
                ctx.textAlign = 'center';
                ctx.font = '62px Arial';
                ctx.fillText(':', canvasWidth / 2, yPosition);
                
                ctx.textAlign = 'right';
                ctx.font = 'bold 64px Arial';
                ctx.fillText(`₹ ${goldRate}`, canvasWidth - 140, yPosition);
                
                yPosition += 95;
                
                // Continue to silver section
                drawSilverSection();
            };
            goldIcon.onerror = function() {
                // Fallback without icon
                ctx.fillStyle = '#2c3e50';
                ctx.font = '62px Arial';
                ctx.textAlign = 'left';
                ctx.fillText('Gold', 140, yPosition);
                
                ctx.textAlign = 'center';
                ctx.font = '62px Arial';
                ctx.fillText(':', canvasWidth / 2, yPosition);
                
                ctx.textAlign = 'right';
                ctx.font = 'bold 64px Arial';
                ctx.fillText(`₹ ${goldRate}`, canvasWidth - 140, yPosition);
                
                yPosition += 95;
                drawSilverSection();
            };
            goldIcon.src = 'gold.jpg';
        } else {
            // Skip gold, go to silver
            drawSilverSection();
        }
        
        function drawSilverSection() {
            if (!silverRate) {
                // No silver rate, finish section
                resolve(yPosition + 30);
                return;
            }
            
            // Load silver icon
            const silverIcon = new Image();
            silverIcon.onload = function() {
                // Draw silver icon (bigger size - 60x60)
                ctx.drawImage(silverIcon, 110, yPosition - 42, 60, 60);
                
                // Silver rate text
                ctx.fillStyle = '#2c3e50';
                ctx.font = '62px Arial';
                ctx.textAlign = 'left';
                ctx.fillText('Silver', 185, yPosition);
                
                ctx.textAlign = 'center';
                ctx.font = '62px Arial';
                ctx.fillText(':', canvasWidth / 2, yPosition);
                
                ctx.textAlign = 'right';
                ctx.font = 'bold 64px Arial';
                ctx.fillText(`₹ ${silverRate}`, canvasWidth - 140, yPosition);
                
                // Spacing after section
                resolve(yPosition + 130);
            };
            silverIcon.onerror = function() {
                // Fallback: draw without silver icon
                ctx.fillStyle = '#2c3e50';
                ctx.font = '62px Arial';
                ctx.textAlign = 'left';
                ctx.fillText('Silver', 140, yPosition);
                
                ctx.textAlign = 'center';
                ctx.font = '62px Arial';
                ctx.fillText(':', canvasWidth / 2, yPosition);
                
                ctx.textAlign = 'right';
                ctx.font = 'bold 64px Arial';
                ctx.fillText(`₹ ${silverRate}`, canvasWidth - 140, yPosition);
                
                resolve(yPosition + 130);
            };
            silverIcon.src = 'silver.jpg';
        }
    });
}

// Draw date and time
function drawDateTime(ctx, canvasWidth, yPosition, date, time) {
    ctx.fillStyle = '#555';
    ctx.font = 'bold 52px Arial';
    ctx.textAlign = 'center';
    ctx.fillText('Updated:', canvasWidth / 2, yPosition);
    
    ctx.font = '54px Arial';
    ctx.fillText(date, canvasWidth / 2, yPosition + 80);
    ctx.fillText(time, canvasWidth / 2, yPosition + 150);
    
    return yPosition + 220;
}

// Draw custom message
function drawCustomMessage(ctx, canvasWidth, yPosition, message) {
    ctx.fillStyle = '#c9a961';
    ctx.strokeStyle = '#c9a961';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(150, yPosition);
    ctx.lineTo(canvasWidth - 150, yPosition);
    ctx.stroke();
    
    yPosition += 90;
    
    ctx.fillStyle = '#2c3e50';
    ctx.font = '48px Arial';
    ctx.textAlign = 'center';
    
    // Handle multi-line messages
    const lines = message.split('\n');
    const maxWidth = canvasWidth - 200;
    
    lines.forEach(line => {
        // Word wrap if line is too long
        const words = line.split(' ');
        let currentLine = '';
        
        words.forEach(word => {
            const testLine = currentLine + (currentLine ? ' ' : '') + word;
            const metrics = ctx.measureText(testLine);
            
            if (metrics.width > maxWidth && currentLine) {
                ctx.fillText(currentLine, canvasWidth / 2, yPosition);
                yPosition += 60;
                currentLine = word;
            } else {
                currentLine = testLine;
            }
        });
        
        if (currentLine) {
            ctx.fillText(currentLine, canvasWidth / 2, yPosition);
            yPosition += 60;
        }
    });
}

// Share to WhatsApp
async function shareToWhatsApp() {
    const canvas = document.getElementById('posterCanvas');
    const customMessage = document.getElementById('customMessage').value.trim();
    
    try {
        // Convert canvas to blob
        const blob = await new Promise(resolve => canvas.toBlob(resolve, 'image/png', 1.0));
        const posterDate = document.getElementById('posterDate').value;
        const formattedDate = formatDate(posterDate).replace(/-/g, '');
        const fileName = `shabari-rates-${formattedDate}.png`;
        const file = new File([blob], fileName, { type: 'image/png' });
        
        // Check if Web Share API is available (works on mobile)
        if (navigator.share && navigator.canShare && navigator.canShare({ files: [file] })) {
            await navigator.share({
                files: [file],
                title: 'Sri Shabari Jewellery - Rate Update',
                text: customMessage || 'Today\'s gold and silver rates'
            });
        } else {
            // Fallback: Download image and open WhatsApp
            const dataURL = canvas.toDataURL('image/png', 1.0);
            const link = document.createElement('a');
            link.download = fileName;
            link.href = dataURL;
            document.body.appendChild(link);
            link.click();
            document.body.removeChild(link);
            
            // Show instructions
            alert('Image downloaded!\n\nPlease:\n1. Open WhatsApp\n2. Go to your group\n3. Attach the downloaded image');
        }
        
    } catch (error) {
        if (error.name !== 'AbortError') {
            console.error('Error sharing:', error);
            alert('Could not share. Please try the Download button instead.');
        }
    }
}

// Download image
function downloadImage() {
    const canvas = document.getElementById('posterCanvas');
    const posterDate = document.getElementById('posterDate').value;
    const formattedDate = formatDate(posterDate).replace(/-/g, '');
    
    try {
        // Convert canvas to data URL
        const dataURL = canvas.toDataURL('image/png', 1.0);
        
        // Create download link
        const link = document.createElement('a');
        link.download = `shabari-rates-${formattedDate}.png`;
        link.href = dataURL;
        
        // Trigger download
        document.body.appendChild(link);
        link.click();
        
        // Cleanup
        setTimeout(() => {
            document.body.removeChild(link);
        }, 100);
        
    } catch (error) {
        console.error('Download error:', error);
        alert('Download failed. Please try again.');
    }
}

// Edit details (go back to form)
function editDetails() {
    document.getElementById('previewSection').style.display = 'none';
    window.scrollTo({ top: 0, behavior: 'smooth' });
}
