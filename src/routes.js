const express = require('express')
const playlistController = require('./controllers/playlistsController')
const router = express.Router()

router.get('/', playlistController.index)
router.get('/playlists', playlistController.index)
router.get('/playlists/:id', playlistController.show)

router.post('/playlists', playlistController.create)
router.delete('/playlists/:id', playlistController.deletePlaylist)

router.put('/playlists/:id/update', playlistController.update)

router.post('/playlists/:id/addMusic', playlistController.addMusic)
router.delete('/playlists/:id/delete/:musicId', playlistController.deleteMusic)

module.exports = router