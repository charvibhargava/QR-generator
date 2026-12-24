const form = document.getElementById('generate-form');
const qr = document.getElementById('qrcode');

const onGenerateSubmit = (e) => {
    e.preventDefault();

    const url = document.getElementById('url').value;
    const size = document.getElementById('size').value;

    if(url === ''){
        alert('Please enter a URL')
    }
    else{
        // Remove the last code, so a second click does not stack a new one under it.
        qr.innerHTML = '';
        showSpinner();

        
        setTimeout(() => {
            hideSpinner();
            
            generateQRCode(url, size);

        }, 500);
    }
};


  
const generateQRCode = ( url, size) => {
    const  qrcode = new QRCode('qrcode', {
        text: url,
        width: Number(size),
        height: Number(size)
    })
};

const showSpinner = () => {
    document.getElementById('spinner').style.display = 'block';
};

const hideSpinner = () => {
    document.getElementById('spinner').style.display = 'none';
};

form.addEventListener('submit', onGenerateSubmit);