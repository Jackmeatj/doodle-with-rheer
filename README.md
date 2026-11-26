<<<<<<< HEAD
# Doodle with Rheer

A beginner-friendly art gallery web app made with React + Vite, Express and Docker.

## Run with Docker Desktop
1. Install and open Docker Desktop.
2. Open Terminal and `cd` into this project folder.
3. (Recommended) Copy `.env.example` to `.env` and change `ADMIN_PASSWORD` to a private password. Keep it secret and ask a parent/trusted adult to help.
4. Build and start: `docker compose up --build`
5. Visit http://localhost:3000
6. To stop: press `Ctrl+C` in the terminal, or run `docker compose down` in another terminal.

Uploaded artwork and gallery metadata persist in `./uploads` and `./data` folders.

## Features
- Responsive home/artist intro and artwork gallery
- Gallery category filters
- Upload artwork (JPEG, PNG, WebP, GIF; up to 8 MB)
- Upload password protection
- Artwork titles, descriptions and category tags
- Like button with visitor-browser memory and server-side tally for uploaded art
- Local Docker persistence
- Safe feedback guidance (no public chat or contact details)

## Before hosting publicly
This is a starter project, not a hardened production platform. Ask a parent/trusted adult to help. Change the upload password, use HTTPS, restrict/admin-protect upload access, back up the uploads and data folders, and consider moderating uploads/comments. Avoid displaying personal details or enabling unrestricted messaging. The four demo artworks are example imagery and should be replaced with the artist's own work or properly licensed images.
