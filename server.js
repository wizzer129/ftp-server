const { FtpSrv } = require('ftp-srv');
const path = require('path');

const UPLOAD_DIR = path.join(__dirname, 'upload');
const PORT = process.env.FTP_PORT || 2121;
const HOST = process.env.FTP_HOST || '0.0.0.0';

const url = `ftp://${HOST}:${PORT}`;

const ftpServer = new FtpSrv({
	url,
	anonymous: true,
	file_format: 'ls',
});

ftpServer.on('login', ({ connection, username, password }, resolve, reject) => {
	// Accept anonymous or any username/password and set the root to upload directory
	console.log('User logged in:', { username, password });
	
	connection.on('STOR', (error, filePath) => {
		if (error) {
			console.error('Upload error:', error);
		} else {
			console.log('File uploaded:', filePath);
		}
	});
	
	connection.on('RETR', (error, filePath) => {
		if (error) {
			console.error('Download error:', error);
		} else {
			console.log('File downloaded:', filePath);
		}
	});
	
	resolve({ root: UPLOAD_DIR });
});

ftpServer.on('client-error', ({ connection, context, error }) => {
	console.error('Client error', context, error);
});

ftpServer
	.listen()
	.then(() =>
		console.log(`FTP server running at ${url}, uploading to ${UPLOAD_DIR}`)
	)
	.catch((err) => {
		console.error('Failed to start FTP server:', err);
		process.exit(1);
	});
