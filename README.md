# FTP Server

Simple Node.js FTP server that accepts uploads and saves them to the `upload` directory.

Requirements

-   Node.js 14+

Install

```bash
npm install
```

Run

```bash
npm run start-ftp
```

By default it listens on port `2121`. To change the port set `FTP_PORT` env var, for example:

```bash
FTP_PORT=21 npm run start-ftp
```

Test upload

Use any FTP client (FileZilla, curl, lftp) to connect to `ftp://localhost:2121` and upload files; they'll be saved to `./upload`.
